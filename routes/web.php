<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\LeaderController;
use App\Http\Controllers\ManagementController;
use App\Http\Controllers\MemberPortalController;
use App\Http\Controllers\ParentPortalController;
use App\Http\Controllers\PortalController;
use App\Http\Controllers\PublicController;
use App\Http\Controllers\SetupController;
use App\Http\Controllers\SuperAdminController;
use App\Http\Controllers\WorkspaceController;
use Illuminate\Support\Facades\Route;

// First-run Setup Wizard (Clean initialization without fake real data)
Route::get('/setup', [SetupController::class, 'show'])->name('setup.show');
Route::post('/setup', [SetupController::class, 'store'])->name('setup.store');

// Public Showcase & Onboarding
Route::get('/', [PublicController::class, 'home'])->name('public.home');
Route::middleware('feature:M01')->group(function (): void {
    Route::get('/join', [PublicController::class, 'showJoin'])->name('public.join');
    Route::post('/join', [PublicController::class, 'submitJoin'])->name('public.join.store');
});
Route::get('/verify-certificate', [PublicController::class, 'verifyCertificate'])
    ->middleware('feature:M34')
    ->name('public.verify-certificate');

// Authentication & Invitations
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login'])->name('login.attempt');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
Route::get('/invite/{token}', [AuthController::class, 'showInvite'])->name('invite.show');
Route::post('/invite/{token}', [AuthController::class, 'acceptInvite'])->name('invite.accept');

// Unified Portal Entry & Redirect from legacy /admin
Route::middleware(['auth', 'active.user'])->group(function (): void {
    Route::redirect('/admin', '/portal');
    Route::get('/portal', [PortalController::class, 'home'])->name('portal.home');
    Route::post('/portal/notifications/{notification}/read', [PortalController::class, 'markNotificationRead'])->name('portal.notifications.read');
    Route::post('/portal/preferences', [PortalController::class, 'updatePreferences'])->name('portal.preferences');

    Route::get('/workspace/{workspace}', [WorkspaceController::class, 'show'])->name('workspace.show');
    Route::post('/safeguarding/reports', [WorkspaceController::class, 'storeSafeguardingReport'])->name('safeguarding.store');
});

// Super Admin Portal
Route::prefix('super-admin')
    ->name('super-admin.')
    ->middleware(['auth', 'active.user', 'portal:super_admin'])
    ->group(function (): void {
        Route::get('/', [SuperAdminController::class, 'index'])->name('index');
        Route::get('/features', [SuperAdminController::class, 'features'])->name('features');
        Route::post('/features/profile', [SuperAdminController::class, 'applyProfile'])->name('features.profile');
        Route::post('/features/{code}/enable', [SuperAdminController::class, 'enableFeature'])->name('features.enable');
        Route::post('/features/{code}/disable', [SuperAdminController::class, 'disableFeature'])->name('features.disable');
        Route::post('/features/{code}/unit-override', [SuperAdminController::class, 'setUnitOverride'])->name('features.unit-override');
        Route::get('/accounts', [SuperAdminController::class, 'accounts'])->name('accounts');
        Route::post('/accounts/invite', [SuperAdminController::class, 'inviteUser'])->name('accounts.invite');
        Route::post('/accounts/{user}/roles', [SuperAdminController::class, 'assignRole'])->name('accounts.assign-role');
        Route::post('/accounts/{user}/status', [SuperAdminController::class, 'toggleUserStatus'])->name('accounts.status');
        Route::get('/system', [SuperAdminController::class, 'system'])->name('system');
        Route::post('/backups', [SuperAdminController::class, 'createBackup'])->name('backups.store');
        Route::post('/backups/settings', [SuperAdminController::class, 'updateBackupSettings'])->name('backups.settings');
        Route::post('/backups/run-scheduled', [SuperAdminController::class, 'runScheduledBackupNow'])->name('backups.run-scheduled');
        Route::get('/backups/{backup}/download', [SuperAdminController::class, 'downloadBackup'])->name('backups.download');
        Route::post('/backups/{backup}/verify', [SuperAdminController::class, 'verifyBackup'])->name('backups.verify');
        Route::post('/backups/{backup}/restore', [SuperAdminController::class, 'restoreBackup'])->name('backups.restore');
        Route::post('/migrations/baseline', [SuperAdminController::class, 'baselineMigrations'])->name('migrations.baseline');
        Route::post('/migrations/run', [SuperAdminController::class, 'runPendingMigrations'])->name('migrations.run');
        Route::post('/migrations/{migration}/reapply', [SuperAdminController::class, 'reapplyMigration'])->name('migrations.reapply');
        Route::post('/migrations/{migration}/seal', [SuperAdminController::class, 'sealMigration'])->name('migrations.seal');
        Route::post('/automations/{rule}/run', [SuperAdminController::class, 'runAutomation'])->name('automations.run');
    });

// Group Management Portal
Route::prefix('management')
    ->name('management.')
    ->middleware(['auth', 'active.user', 'portal:management'])
    ->group(function (): void {
        Route::get('/', [ManagementController::class, 'index'])->name('index');
        Route::get('/approvals', [ManagementController::class, 'approvals'])->name('approvals');
        Route::post('/join-requests/{joinRequest}/approve', [ManagementController::class, 'approveJoinRequest'])
            ->middleware('feature:M01')
            ->name('join-requests.approve');
        Route::post('/transfers/scan', [ManagementController::class, 'scanTransfers'])
            ->middleware('feature:M21')
            ->name('transfers.scan');
        Route::post('/transfers/{proposal}/approve', [ManagementController::class, 'approveTransfer'])
            ->middleware('feature:M21')
            ->name('transfers.approve');
        Route::post('/nominations/{nomination}/approve', [ManagementController::class, 'approveNomination'])
            ->middleware('feature:M19')
            ->name('nominations.approve');

        Route::get('/organization', [ManagementController::class, 'organization'])->name('organization');
        Route::post('/stages', [ManagementController::class, 'storeStage'])->name('stages.store');
        Route::post('/units', [ManagementController::class, 'storeUnit'])->name('units.store');
        Route::post('/teams', [ManagementController::class, 'storeTeam'])->name('teams.store');
        Route::post('/seasons/{season}/close', [ManagementController::class, 'closeSeason'])->name('seasons.close');

        Route::get('/education', [ManagementController::class, 'education'])->name('education');
        Route::post('/plans', [ManagementController::class, 'storePlan'])
            ->middleware('feature:M14')
            ->name('plans.store');
        Route::post('/plans/{plan}/approve', [ManagementController::class, 'approvePlan'])
            ->middleware('feature:M14')
            ->name('plans.approve');
        Route::post('/certificates', [ManagementController::class, 'issueCertificate'])
            ->middleware('feature:M34')
            ->name('certificates.store');

        Route::get('/operations', [ManagementController::class, 'operations'])->name('operations');
        Route::post('/fees', [ManagementController::class, 'storeFeeDefinition'])
            ->middleware('feature:M28')
            ->name('fees.store');
        Route::post('/payments/{submission}/verify', [ManagementController::class, 'verifyPayment'])
            ->middleware('feature:M28')
            ->name('payments.verify');
        Route::post('/inventory', [ManagementController::class, 'storeInventoryItem'])
            ->middleware('feature:M29')
            ->name('inventory.store');
        Route::post('/camps', [ManagementController::class, 'storeCamp'])
            ->middleware('feature:M22')
            ->name('camps.store');
        Route::post('/import', [ManagementController::class, 'processImport'])
            ->middleware('feature:M41')
            ->name('import.process');

        Route::get('/reports', [ManagementController::class, 'reports'])
            ->middleware('feature:M36')
            ->name('reports.index');
        Route::get('/reports/{reportCode}/export', [ManagementController::class, 'exportReportCsv'])
            ->middleware('feature:M36')
            ->name('reports.export');
    });

// Leader Portal
Route::prefix('leader')
    ->name('leader.')
    ->middleware(['auth', 'active.user', 'portal:leader'])
    ->group(function (): void {
        Route::get('/', [LeaderController::class, 'index'])->name('index');
        Route::post('/meetings', [LeaderController::class, 'storeMeeting'])
            ->middleware('feature:M06')
            ->name('meetings.store');
        Route::get('/meetings/{meeting}/live', [LeaderController::class, 'liveMeeting'])
            ->middleware('feature:M06,meeting')
            ->name('meetings.live');
        Route::post('/meetings/{meeting}/open-attendance', [LeaderController::class, 'openAttendance'])
            ->middleware('feature:M07,meeting')
            ->name('meetings.open-attendance');
        Route::post('/attendance/{session}/record', [LeaderController::class, 'recordAttendance'])->name('attendance.record');
        Route::post('/attendance/{session}/close', [LeaderController::class, 'closeAttendance'])->name('attendance.close');
        Route::post('/meetings/{meeting}/roll-call', [LeaderController::class, 'startRollCall'])
            ->middleware('feature:M07,meeting')
            ->name('meetings.roll-call');
        Route::post('/roll-call/{entry}/verify', [LeaderController::class, 'verifyRollCallEntry'])->name('roll-call.verify');
        Route::post('/attendance/{session}/handover', [LeaderController::class, 'verifyHandover'])->name('attendance.handover');
        Route::post('/segments/{segment}/update', [LeaderController::class, 'updateSegment'])->name('segments.update');
        Route::post('/meetings/{meeting}/cancel', [LeaderController::class, 'cancelMeeting'])->name('meetings.cancel');
        Route::post('/evaluations', [LeaderController::class, 'evaluateSkill'])
            ->middleware('feature:M18')
            ->name('evaluations.store');
        Route::post('/excuses/{excuse}/approve', [LeaderController::class, 'approveExcuse'])->name('excuses.approve');
        Route::post('/meetings/{meeting}/inspection', [LeaderController::class, 'storeInspection'])
            ->middleware('feature:M38,meeting')
            ->name('meetings.inspection');

        Route::get('/tasks', [LeaderController::class, 'tasks'])
            ->middleware('feature:M16')
            ->name('tasks');
        Route::post('/tasks/{task}', [LeaderController::class, 'updateTask'])
            ->middleware('feature:M16')
            ->name('tasks.update');

        Route::get('/roster', [LeaderController::class, 'roster'])->name('roster');
        Route::post('/people/{person}/cards', [LeaderController::class, 'issueCard'])
            ->middleware('feature:M04')
            ->name('cards.issue');
        Route::post('/cards/{card}/suspend', [LeaderController::class, 'suspendCard'])
            ->middleware('feature:M04')
            ->name('cards.suspend');
        Route::post('/health/{health}/approve', [LeaderController::class, 'reviewHealthUpdate'])->name('health.approve');
    });

// Parent Portal
Route::prefix('parent')
    ->name('parent.')
    ->middleware(['auth', 'active.user', 'portal:parent', 'feature:M02'])
    ->group(function (): void {
        Route::get('/', [ParentPortalController::class, 'index'])->name('index');
        Route::post('/excuses', [ParentPortalController::class, 'submitExcuse'])->name('excuses.store');
        Route::post('/consents', [ParentPortalController::class, 'respondConsent'])->name('consents.respond');
        Route::post('/health', [ParentPortalController::class, 'proposeHealthUpdate'])->name('health.propose');
        Route::get('/checkout', [ParentPortalController::class, 'checkout'])
            ->middleware('feature:M28')
            ->name('checkout');
        Route::post('/checkout', [ParentPortalController::class, 'submitPayment'])
            ->middleware('feature:M28')
            ->name('checkout.submit');
        Route::post('/threads', [ParentPortalController::class, 'storeThreadMessage'])
            ->middleware('feature:M35')
            ->name('threads.store');
    });

// Member Portal
Route::prefix('member')
    ->name('member.')
    ->middleware(['auth', 'active.user', 'portal:member', 'feature:M03'])
    ->group(function (): void {
        Route::get('/', [MemberPortalController::class, 'index'])->name('index');
        Route::post('/check-in', [MemberPortalController::class, 'selfCheckIn'])
            ->middleware('feature:M10')
            ->name('check-in');
        Route::post('/self-assess', [MemberPortalController::class, 'selfAssess'])
            ->middleware('feature:M18')
            ->name('self-assess');
        Route::post('/camps/{camp}/register', [MemberPortalController::class, 'registerCamp'])
            ->middleware('feature:M22')
            ->name('camps.register');
    });
