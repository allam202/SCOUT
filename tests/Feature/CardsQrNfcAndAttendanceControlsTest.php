<?php

use App\Enums\AttendanceStatus;
use App\Enums\CardStatus;
use App\Enums\MembershipStatus;
use App\Enums\RoleKey;
use App\Models\AgeStage;
use App\Models\AuditLog;
use App\Models\Person;
use App\Models\PortalNotification;
use App\Models\ScoutCard;
use App\Models\ScoutMeeting;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\Unit;
use App\Models\User;
use App\Models\UserRole;
use App\Services\AttendanceAndSafetyService;
use App\Services\QrCodeService;
use App\Services\SetupAndTemplatesService;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function setupCardAndAttendanceEnvironment(): array
{
    $init = app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'المشرف العام',
        'super_admin_email' => 'admin@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'operating_profile' => 'full_suite',
        'apply_optional_templates' => true,
    ]);

    return [
        'admin' => $init['super_admin'],
        'group' => $init['group'],
        'season' => Season::firstOrFail(),
        'stage' => AgeStage::firstOrFail(),
    ];
}

test('account edit auto-provisions person and supports qr, nfc, suspend, reactivate, update, and permanent delete', function (): void {
    $env = setupCardAndAttendanceEnvironment();
    $admin = $env['admin'];

    $standaloneUser = User::factory()->create([
        'name' => 'كريم القائد الميداني',
        'email' => 'kareem@ummah.test',
        'phone' => '01099887766',
        'status' => 'active',
    ]);
    expect($standaloneUser->person)->toBeNull();

    // Opening account edit auto-provisions linked Person profile
    $this->actingAs($admin)
        ->get(route('super-admin.accounts.edit', $standaloneUser))
        ->assertOk()
        ->assertSee('data-scanner-mode="enroll"', false);

    $person = $standaloneUser->fresh()->person;
    expect($person)->not->toBeNull();

    // Update account profile fields
    $this->actingAs($admin)
        ->post(route('super-admin.accounts.update', $standaloneUser), [
            'name' => 'كريم محمد الميداني',
            'email' => 'kareem.updated@ummah.test',
            'phone' => '01011223344',
            'status' => 'active',
        ])
        ->assertRedirect();

    expect($standaloneUser->fresh()->email)->toBe('kareem.updated@ummah.test');
    expect($person->fresh()->full_name_ar)->toBe('كريم محمد الميداني');

    // Enroll NFC-only card via Super Admin account route
    $this->actingAs($admin)
        ->post(route('super-admin.accounts.cards.store', $standaloneUser), [
            'mode' => 'nfc',
            'template_style' => 'obsidian',
            'nfc_uid' => '04:aa:bb:cc',
        ])
        ->assertRedirect();

    $nfcCard = $person->scoutCards()->latest('id')->firstOrFail();
    expect($nfcCard->nfc_uid)->toBe('04:AA:BB:CC');
    expect($nfcCard->qr_token)->toStartWith('NFC-ONLY-');
    expect($nfcCard->status)->toBe(CardStatus::Active);

    // Enroll second card (QR + NFC) without replacing the previous card
    $this->actingAs($admin)
        ->post(route('super-admin.accounts.cards.store', $standaloneUser), [
            'mode' => 'both',
            'template_style' => 'holo',
            'qr_token' => 'QR-CUSTOM-7788',
            'nfc_uid' => '04:dd:ee:ff',
            'replace_existing' => '0',
        ])
        ->assertRedirect();

    expect($person->scoutCards()->where('status', CardStatus::Active->value)->count())->toBe(2);

    // Verify SVG QR data URI generation
    $qrCard = $person->scoutCards()->where('qr_token', 'QR-CUSTOM-7788')->firstOrFail();
    $svgUri = app(QrCodeService::class)->toSvgDataUri($qrCard->qr_token);
    expect($svgUri)->toStartWith('data:image/svg+xml;base64,');
    expect(base64_decode(substr($svgUri, strpos($svgUri, ',') + 1)))->toContain('<svg');

    // Duplicate NFC UID must fail validation
    $this->actingAs($admin)
        ->post(route('super-admin.accounts.cards.store', $standaloneUser), [
            'mode' => 'both',
            'template_style' => 'cyber',
            'nfc_uid' => '04:AA:BB:CC',
        ])
        ->assertSessionHasErrors('nfc_uid');

    // Update card NFC identifier
    $this->actingAs($admin)
        ->post(route('cards.identifiers', $qrCard), [
            'nfc_uid' => '04:99:88:77',
        ])
        ->assertRedirect();
    expect($qrCard->fresh()->nfc_uid)->toBe('04:99:88:77');

    // Temporary suspend & Reactivate
    $this->actingAs($admin)
        ->post(route('cards.suspend-manage', $qrCard), [
            'status' => 'suspended',
            'reason' => 'تعطيل مؤقت للصيانة',
        ])
        ->assertRedirect();
    expect($qrCard->fresh()->status)->toBe(CardStatus::Suspended);

    $this->actingAs($admin)
        ->post(route('cards.reactivate', $qrCard))
        ->assertRedirect();
    expect($qrCard->fresh()->status)->toBe(CardStatus::Active);

    // Permanent delete
    $deletedId = $nfcCard->id;
    $this->actingAs($admin)
        ->delete(route('cards.destroy', $nfcCard))
        ->assertRedirect();

    expect(ScoutCard::find($deletedId))->toBeNull();
    expect(AuditLog::where('action', 'card.deleted')->exists())->toBeTrue();
});

test('lost card scan emits urgent lost_alarm and alerts super admin while valid ajax qr and nfc scans succeed', function (): void {
    $env = setupCardAndAttendanceEnvironment();
    $admin = $env['admin'];
    $unit = Unit::create([
        'scout_group_id' => $env['group']->id,
        'age_stage_id' => $env['stage']->id,
        'name_ar' => 'فرقة الفتيان',
        'code' => 'U-FITYAN',
        'status' => 'active',
    ]);

    $leader = User::factory()->create(['status' => 'active']);
    UserRole::create([
        'user_id' => $leader->id,
        'role_key' => RoleKey::UnitLeader->value,
        'scope_type' => 'unit',
        'scope_id' => $unit->id,
        'is_active' => true,
        'assigned_at' => now(),
    ]);

    $scoutA = Person::create(['membership_number' => 'UMH-Q-01', 'full_name_ar' => 'عمر سالم', 'first_name_ar' => 'عمر', 'gender' => 'male']);
    $scoutB = Person::create(['membership_number' => 'UMH-Q-02', 'full_name_ar' => 'زياد ناصر', 'first_name_ar' => 'زياد', 'gender' => 'male']);
    ScoutMembership::create(['person_id' => $scoutA->id, 'season_id' => $env['season']->id, 'age_stage_id' => $env['stage']->id, 'unit_id' => $unit->id, 'effective_from' => now()->toDateString(), 'is_current' => true, 'status' => MembershipStatus::Active->value]);
    ScoutMembership::create(['person_id' => $scoutB->id, 'season_id' => $env['season']->id, 'age_stage_id' => $env['stage']->id, 'unit_id' => $unit->id, 'effective_from' => now()->toDateString(), 'is_current' => true, 'status' => MembershipStatus::Active->value]);

    // Issue lost card and replacement active card for Scout A, plus NFC-only card for Scout B
    $this->actingAs($admin)->post(route('cards.issue-person', $scoutA), [
        'mode' => 'both',
        'template_style' => 'obsidian',
        'qr_token' => 'QR-LOST-001',
        'nfc_uid' => '11:22:33:44',
    ])->assertRedirect();
    $lostCard = $scoutA->scoutCards()->where('qr_token', 'QR-LOST-001')->firstOrFail();

    $this->actingAs($admin)->post(route('cards.suspend-manage', $lostCard), [
        'status' => 'lost',
        'reason' => 'فقدان أثناء المخيم',
    ])->assertRedirect();

    $this->actingAs($admin)->post(route('cards.issue-person', $scoutA), [
        'mode' => 'qr',
        'template_style' => 'cyber',
        'qr_token' => 'QR-ACTIVE-002',
    ])->assertRedirect();

    $this->actingAs($admin)->post(route('cards.issue-person', $scoutB), [
        'mode' => 'nfc',
        'template_style' => 'titanium',
        'nfc_uid' => 'aa:bb:cc:77',
    ])->assertRedirect();
    $nfcOnlyToken = $scoutB->scoutCards()->latest('id')->firstOrFail()->qr_token;

    $meeting = ScoutMeeting::create([
        'season_id' => $env['season']->id,
        'unit_id' => $unit->id,
        'title_ar' => 'لقاء المسح الحي',
        'starts_at' => now()->subMinutes(5),
        'ends_at' => now()->addHours(2),
        'status' => 'scheduled',
    ]);
    $session = app(AttendanceAndSafetyService::class)->openAttendanceSession($meeting);

    // 1. Scanning LOST card via JSON AJAX returns lost_alarm + creates mandatory safety notification & audit log
    $this->actingAs($leader)
        ->postJson(route('leader.attendance.record', $session), [
            'method' => 'qr',
            'card_identifier' => 'QR-LOST-001',
            'direction' => 'in',
        ])
        ->assertOk()
        ->assertJson([
            'accepted' => false,
            'outcome' => 'rejected_lost_card',
            'alert_level' => 'lost_alarm',
        ]);

    expect(AuditLog::where('action', 'card.lost_scanned_attempt')->exists())->toBeTrue();
    expect(PortalNotification::where('user_id', $admin->id)->where('priority', 'urgent')->exists())->toBeTrue();

    // 2. Scanning NFC-ONLY synthetic QR token via QR channel must fail cleanly
    $this->actingAs($leader)
        ->postJson(route('leader.attendance.record', $session), [
            'method' => 'qr',
            'card_identifier' => $nfcOnlyToken,
            'direction' => 'in',
        ])
        ->assertStatus(422)
        ->assertJson(['accepted' => false]);

    // 3. Scanning valid QR card via AJAX returns accepted & updates attendance record
    $this->actingAs($leader)
        ->postJson(route('leader.attendance.record', $session), [
            'method' => 'qr',
            'card_identifier' => 'QR-ACTIVE-002',
            'direction' => 'in',
        ])
        ->assertOk()
        ->assertJson([
            'accepted' => true,
            'person_id' => $scoutA->id,
            'status' => 'present_on_time',
        ]);

    // 4. Scanning NFC UID (even lowercase) succeeds via NFC channel
    $this->actingAs($leader)
        ->postJson(route('leader.attendance.record', $session), [
            'method' => 'nfc',
            'card_identifier' => 'aa:bb:cc:77',
            'direction' => 'in',
        ])
        ->assertOk()
        ->assertJson([
            'accepted' => true,
            'person_id' => $scoutB->id,
        ]);

    // Deleting a card previously referenced in scan logs/records works cleanly via nullOnDelete
    $activeCardA = $scoutA->scoutCards()->where('qr_token', 'QR-ACTIVE-002')->firstOrFail();
    $this->actingAs($admin)->delete(route('cards.destroy', $activeCardA))->assertRedirect();
    expect(ScoutCard::find($activeCardA->id))->toBeNull();
});

test('manual individual excuse and bulk remaining controls mark only remaining unresolved expected members', function (): void {
    $env = setupCardAndAttendanceEnvironment();
    $unit = Unit::create([
        'scout_group_id' => $env['group']->id,
        'age_stage_id' => $env['stage']->id,
        'name_ar' => 'وحدة البدر',
        'code' => 'U-BADR',
        'status' => 'active',
    ]);

    $leader = User::factory()->create(['status' => 'active']);
    UserRole::create([
        'user_id' => $leader->id,
        'role_key' => RoleKey::UnitLeader->value,
        'scope_type' => 'unit',
        'scope_id' => $unit->id,
        'is_active' => true,
        'assigned_at' => now(),
    ]);

    $p1 = Person::create(['membership_number' => 'UMH-B-01', 'full_name_ar' => 'سعد الأولى', 'first_name_ar' => 'سعد', 'gender' => 'male']);
    $p2 = Person::create(['membership_number' => 'UMH-B-02', 'full_name_ar' => 'معاذ الثانية', 'first_name_ar' => 'معاذ', 'gender' => 'male']);
    $p3 = Person::create(['membership_number' => 'UMH-B-03', 'full_name_ar' => 'طلال الثالثة', 'first_name_ar' => 'طلال', 'gender' => 'male']);

    foreach ([$p1, $p2, $p3] as $p) {
        ScoutMembership::create([
            'person_id' => $p->id,
            'season_id' => $env['season']->id,
            'age_stage_id' => $env['stage']->id,
            'unit_id' => $unit->id,
            'effective_from' => now()->toDateString(),
            'is_current' => true,
            'status' => MembershipStatus::Active->value,
        ]);
    }

    $meeting = ScoutMeeting::create([
        'season_id' => $env['season']->id,
        'unit_id' => $unit->id,
        'title_ar' => 'اجتماع الضبط الجماعي',
        'starts_at' => now()->subMinutes(5),
        'ends_at' => now()->addHours(2),
        'status' => 'scheduled',
    ]);
    $session = app(AttendanceAndSafetyService::class)->openAttendanceSession($meeting);

    // Verify meeting-live page shows live scanner & bulk controls
    $this->actingAs($leader)
        ->get(route('leader.meetings.live', $meeting))
        ->assertOk()
        ->assertSee('data-scanner-mode="attendance"', false)
        ->assertSee('تحديد كل المتبقين غائبين بدون عذر');

    // Mark p1 present manually
    $this->actingAs($leader)
        ->post(route('leader.attendance.record', $session), [
            'method' => 'manual',
            'person_id' => $p1->id,
            'direction' => 'in',
        ])
        ->assertRedirect();

    // Mark p2 absent_excused with custom excuse reason
    $rec2 = $session->records()->where('person_id', $p2->id)->firstOrFail();
    $this->actingAs($leader)
        ->post(route('leader.attendance.correct', $rec2), [
            'status' => 'absent_excused',
            'reason' => 'ظرف صحي بعلم الأسرة',
        ])
        ->assertRedirect();

    // Bulk mark remaining expected unresolved members (only p3!) as absent_unexcused
    $this->actingAs($leader)
        ->post(route('leader.attendance.mark-remaining', $session), [
            'status' => 'absent_unexcused',
            'reason' => 'تحديد جميع المتبقين غائبين بدون عذر',
        ])
        ->assertRedirect();

    expect($session->records()->where('person_id', $p1->id)->firstOrFail()->status)->toBe(AttendanceStatus::PresentOnTime);
    expect($session->records()->where('person_id', $p2->id)->firstOrFail()->status)->toBe(AttendanceStatus::AbsentExcused);
    expect($session->records()->where('person_id', $p3->id)->firstOrFail()->status)->toBe(AttendanceStatus::AbsentUnexcused);
});

test('non-privileged unit leader cannot manage cards of another unit and qr decode endpoint handles invalid images', function (): void {
    $env = setupCardAndAttendanceEnvironment();
    $unitA = Unit::create(['scout_group_id' => $env['group']->id, 'age_stage_id' => $env['stage']->id, 'name_ar' => 'وحدة أ', 'code' => 'UA', 'status' => 'active']);
    $unitB = Unit::create(['scout_group_id' => $env['group']->id, 'age_stage_id' => $env['stage']->id, 'name_ar' => 'وحدة ب', 'code' => 'UB', 'status' => 'active']);

    $scoutB = Person::create(['membership_number' => 'UMH-UB-1', 'full_name_ar' => 'كشاف وحدة ب', 'first_name_ar' => 'كشاف', 'gender' => 'male']);
    ScoutMembership::create(['person_id' => $scoutB->id, 'season_id' => $env['season']->id, 'age_stage_id' => $env['stage']->id, 'unit_id' => $unitB->id, 'effective_from' => now()->toDateString(), 'is_current' => true, 'status' => MembershipStatus::Active->value]);

    $leaderUser = User::factory()->create(['status' => 'active']);
    UserRole::create([
        'user_id' => $leaderUser->id,
        'role_key' => RoleKey::UnitLeader->value,
        'scope_type' => 'unit',
        'scope_id' => $unitA->id,
        'is_active' => true,
        'assigned_at' => now(),
    ]);

    $this->actingAs($leaderUser)
        ->post(route('cards.issue-person', $scoutB), [
            'mode' => 'qr',
            'template_style' => 'obsidian',
        ])
        ->assertForbidden();

    // Blank 1x1 PNG decodes cleanly without throwing exception -> found: false
    $blankPng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
    $this->actingAs($leaderUser)
        ->postJson(route('cards.decode-qr'), ['image' => $blankPng])
        ->assertOk()
        ->assertJson(['found' => false, 'code' => null]);

    // GET /cards/decode-qr opens the interactive scanner console cleanly instead of 405
    $this->actingAs($env['admin'])
        ->get('/cards/decode-qr')
        ->assertOk()
        ->assertSee('ماسح وفحص البطاقات الكشفية (QR / NFC)');

    // Card lookup endpoint verifies active & lost cards cleanly
    $this->actingAs($env['admin'])->post(route('cards.issue-person', $scoutB), [
        'mode' => 'both',
        'template_style' => 'obsidian',
        'qr_token' => 'QR-LOOKUP-55',
        'nfc_uid' => '55:66:77:88',
    ])->assertRedirect();

    $this->actingAs($env['admin'])
        ->postJson(route('cards.lookup'), ['method' => 'qr', 'card_identifier' => 'QR-LOOKUP-55'])
        ->assertOk()
        ->assertJson(['accepted' => true, 'alert_level' => 'ok']);

    $card = $scoutB->scoutCards()->where('qr_token', 'QR-LOOKUP-55')->firstOrFail();
    $this->actingAs($env['admin'])
        ->post(route('cards.suspend-manage', $card), ['status' => 'lost', 'reason' => 'فقدت'])
        ->assertRedirect();

    $this->actingAs($env['admin'])
        ->postJson(route('cards.lookup'), ['method' => 'nfc', 'card_identifier' => '55:66:77:88'])
        ->assertOk()
        ->assertJson(['accepted' => false, 'alert_level' => 'lost_alarm']);
});
