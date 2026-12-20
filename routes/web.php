<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\EducationHubController;
use App\Http\Controllers\FieldOpsController;
use App\Http\Controllers\GroupOrganizationController;
use App\Http\Controllers\LeaderController;
use App\Http\Controllers\ManagementController;
use App\Http\Controllers\MemberPortalController;
use App\Http\Controllers\ParentPortalController;
use App\Http\Controllers\PortalController;
use App\Http\Controllers\PublicController;
use App\Http\Controllers\ScoutCardController;
use App\Http\Controllers\SetupController;
use App\Http\Controllers\SuperAdminController;
use App\Http\Controllers\WorkspaceController;
use Illuminate\Support\Facades\Route;

// First-run Setup Wizard (Clean initialization without fake real data)
Route::get('/setup', [SetupController::class, 'show'])->name('setup.show');
Route::post('/setup/test-db', [SetupController::class, 'testDatabase'])->name('setup.test-db');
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
Route::get('/forgot-password', [AuthController::class, 'showForgotPassword'])->name('password.request');
Route::post('/forgot-password/send-otp', [AuthController::class, 'sendForgotPasswordOtp'])->name('password.otp.send');
Route::post('/forgot-password/reset', [AuthController::class, 'resetPasswordWithOtp'])->name('password.otp.reset');
Route::get('/login/otp', [AuthController::class, 'showOtpLogin'])->name('login.otp.show');
Route::post('/login/otp/send', [AuthController::class, 'sendLoginOtp'])->name('login.otp.send');
Route::post('/login/otp/verify', [AuthController::class, 'verifyLoginOtp'])->name('login.otp.verify');
Route::post('/webhooks/whatscrm', [AuthController::class, 'whatscrmWebhook'])->name('webhooks.whatscrm');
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
    Route::post('/safeguarding/reports/{report}/update', [FieldOpsController::class, 'updateSafeguardingReport'])->name('safeguarding.update');
    Route::post('/announcements/{announcement}/read', [FieldOpsController::class, 'markAnnouncementRead'])->name('announcements.read');
    Route::post('/threads/{thread}/reply', [FieldOpsController::class, 'replyThread'])->name('threads.reply');

    Route::get('/camps/{camp}', [FieldOpsController::class, 'showCamp'])->middleware('feature:M22')->name('camps.show');
    Route::post('/camps/{camp}/members', [FieldOpsController::class, 'registerCampMember'])->middleware('feature:M22')->name('camps.members.store');
    Route::post('/camps/{camp}/lodgings', [FieldOpsController::class, 'storeCampLodging'])->middleware('feature:M22')->name('camps.lodgings.store');
    Route::post('/camps/{camp}/transports', [FieldOpsController::class, 'storeCampTransport'])->middleware('feature:M22')->name('camps.transports.store');
    Route::post('/camps/registrations/{registration}/logistics', [FieldOpsController::class, 'assignCampLogistics'])->middleware('feature:M22')->name('camps.registrations.logistics');
    Route::post('/camps/{camp}/slots', [FieldOpsController::class, 'storeCampSlot'])->middleware('feature:M22')->name('camps.slots.store');
    Route::post('/camps/{camp}/meals', [FieldOpsController::class, 'storeCampMeal'])->middleware('feature:M22')->name('camps.meals.store');
    Route::post('/camps/{camp}/close', [FieldOpsController::class, 'closeCamp'])->middleware('feature:M22')->name('camps.close');

    Route::get('/finance/transactions/{transaction}/receipt', [FieldOpsController::class, 'printTransactionReceipt'])->middleware('feature:M27')->name('finance.transactions.receipt');
    Route::get('/cards/{card}/print', [EducationHubController::class, 'printCard'])->whereNumber('card')->name('cards.print');
    Route::get('/cards/decode-qr', [ScoutCardController::class, 'showScanner'])->name('cards.scanner');
    Route::post('/cards/decode-qr', [ScoutCardController::class, 'decodeQrImage'])->name('cards.decode-qr');
    Route::post('/cards/lookup', [ScoutCardController::class, 'lookupCard'])->middleware('feature:M04')->name('cards.lookup');
    Route::post('/people/{person}/cards/manage', [ScoutCardController::class, 'issueForPerson'])->middleware('feature:M04')->name('cards.issue-person');
    Route::post('/cards/{card}/identifiers', [ScoutCardController::class, 'updateIdentifiers'])->whereNumber('card')->middleware('feature:M04')->name('cards.identifiers');
    Route::post('/cards/{card}/suspend-manage', [ScoutCardController::class, 'suspend'])->whereNumber('card')->middleware('feature:M04')->name('cards.suspend-manage');
    Route::post('/cards/{card}/reactivate', [ScoutCardController::class, 'reactivate'])->whereNumber('card')->middleware('feature:M04')->name('cards.reactivate');
    Route::delete('/cards/{card}', [ScoutCardController::class, 'destroy'])->whereNumber('card')->middleware('feature:M04')->name('cards.destroy');
    Route::get('/education/templates', [EducationHubController::class, 'templates'])->middleware('feature:M13')->name('education.templates');
    Route::post('/education/templates', [EducationHubController::class, 'storeTemplate'])->middleware('feature:M13')->name('education.templates.store');
    Route::post('/education/templates/{template}/approve', [EducationHubController::class, 'approveTemplate'])->middleware('feature:M13')->name('education.templates.approve');
    Route::post('/education/templates/{template}/instantiate', [EducationHubController::class, 'instantiateTemplate'])->middleware('feature:M13')->name('education.templates.instantiate');
});

// Super Admin Portal
Route::prefix('super-admin')
    ->name('super-admin.')
    ->middleware(['auth', 'active.user', 'portal:super_admin'])
    ->group(function (): void {
        Route::get('/', [SuperAdminController::class, 'index'])->name('index');
        Route::get('/features', [SuperAdminController::class, 'features'])->name('features');
        Route::post('/features/profile', [SuperAdminController::class, 'applyProfile'])->name('features.profile');
        Route::post('/features/bulk', [SuperAdminController::class, 'bulkFeatures'])->name('features.bulk');
        Route::post('/features/drafts', [SuperAdminController::class, 'storeFeatureDraft'])->name('features.drafts.store');
        Route::post('/features/drafts/{draft}/approve', [SuperAdminController::class, 'approveFeatureDraft'])->name('features.drafts.approve');
        Route::post('/features/{code}/enable', [SuperAdminController::class, 'enableFeature'])->name('features.enable');
        Route::post('/features/{code}/disable', [SuperAdminController::class, 'disableFeature'])->name('features.disable');
        Route::post('/features/{code}/unit-override', [SuperAdminController::class, 'setUnitOverride'])->name('features.unit-override');
        Route::get('/accounts', [SuperAdminController::class, 'accounts'])->name('accounts');
        Route::get('/accounts/{user}/edit', [SuperAdminController::class, 'editAccount'])->name('accounts.edit');
        Route::post('/accounts/{user}/update', [SuperAdminController::class, 'updateAccount'])->name('accounts.update');
        Route::post('/accounts/{user}/cards', [SuperAdminController::class, 'issueAccountCard'])->name('accounts.cards.store');
        Route::post('/accounts/invite', [SuperAdminController::class, 'inviteUser'])->name('accounts.invite');
        Route::post('/invitations/{invitation}/resend', [SuperAdminController::class, 'resendInvitation'])->name('invitations.resend');
        Route::post('/accounts/{user}/roles', [SuperAdminController::class, 'assignRole'])->name('accounts.assign-role');
        Route::post('/accounts/{user}/status', [SuperAdminController::class, 'toggleUserStatus'])->name('accounts.status');
        Route::post('/accounts/{user}/revoke-sessions', [SuperAdminController::class, 'revokeUserSessions'])->name('accounts.revoke-sessions');
        Route::post('/role-preview/start', [SuperAdminController::class, 'startRolePreview'])->name('role-preview.start');
        Route::post('/role-preview/stop', [SuperAdminController::class, 'stopRolePreview'])->name('role-preview.stop');
        Route::get('/system', [SuperAdminController::class, 'system'])->name('system');
        Route::post('/maintenance', [SuperAdminController::class, 'toggleMaintenance'])->name('maintenance.toggle');
        Route::post('/cache/clear-safe', [SuperAdminController::class, 'clearSafeCache'])->name('cache.clear');
        Route::post('/incidents/{incident}/resolve', [SuperAdminController::class, 'resolveIncident'])->name('incidents.resolve');
        Route::post('/devices', [SuperAdminController::class, 'storeDevice'])->name('devices.store');
        Route::post('/devices/{device}/test', [SuperAdminController::class, 'testDevice'])->name('devices.test');
        Route::post('/devices/{device}/toggle', [SuperAdminController::class, 'toggleDevice'])->name('devices.toggle');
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
        Route::post('/automations/bulk', [SuperAdminController::class, 'bulkAutomations'])->name('automations.bulk');
        Route::post('/automations/{rule}/toggle', [SuperAdminController::class, 'toggleAutomation'])->name('automations.toggle');
        Route::post('/automations/{rule}/run', [SuperAdminController::class, 'runAutomation'])->name('automations.run');
        Route::get('/whatsapp', [SuperAdminController::class, 'whatsapp'])->name('whatsapp');
        Route::post('/whatsapp', [SuperAdminController::class, 'updateWhatsappSettings'])->name('whatsapp.update');
        Route::post('/whatsapp/test-connection', [SuperAdminController::class, 'testWhatsappConnection'])->name('whatsapp.test-connection');
        Route::post('/whatsapp/test-send', [SuperAdminController::class, 'sendWhatsappTest'])->name('whatsapp.test-send');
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
        Route::post('/join-requests/{joinRequest}/reject', [GroupOrganizationController::class, 'rejectJoinRequest'])
            ->middleware('feature:M01')
            ->name('join-requests.reject');
        Route::post('/transfers/scan', [ManagementController::class, 'scanTransfers'])
            ->middleware('feature:M21')
            ->name('transfers.scan');
        Route::post('/transfers/execute-due', [GroupOrganizationController::class, 'executeDueTransfers'])
            ->middleware('feature:M21')
            ->name('transfers.execute-due');
        Route::post('/transfers/{proposal}/approve', [ManagementController::class, 'approveTransfer'])
            ->middleware('feature:M21')
            ->name('transfers.approve');
        Route::post('/transfers/{proposal}/defer', [GroupOrganizationController::class, 'deferTransfer'])
            ->middleware('feature:M21')
            ->name('transfers.defer');
        Route::post('/transfers/{proposal}/reject', [GroupOrganizationController::class, 'rejectTransfer'])
            ->middleware('feature:M21')
            ->name('transfers.reject');
        Route::post('/nominations/{nomination}/approve', [ManagementController::class, 'approveNomination'])
            ->middleware('feature:M19')
            ->name('nominations.approve');
        Route::post('/nominations/{nomination}/reject', [EducationHubController::class, 'rejectNomination'])
            ->middleware('feature:M19')
            ->name('nominations.reject');

        Route::get('/organization', [ManagementController::class, 'organization'])->name('organization');
        Route::post('/stages', [ManagementController::class, 'storeStage'])->name('stages.store');
        Route::post('/units', [ManagementController::class, 'storeUnit'])->name('units.store');
        Route::post('/teams', [ManagementController::class, 'storeTeam'])->name('teams.store');
        Route::post('/departments', [GroupOrganizationController::class, 'storeDepartment'])->name('departments.store');
        Route::post('/venues', [GroupOrganizationController::class, 'storeVenue'])->name('venues.store');
        Route::post('/venues/bookings', [GroupOrganizationController::class, 'bookVenue'])->middleware('feature:M39')->name('venues.book');
        Route::post('/venues/bookings/{booking}/cancel', [GroupOrganizationController::class, 'cancelVenueBooking'])->middleware('feature:M39')->name('venues.cancel');
        Route::post('/assignments', [GroupOrganizationController::class, 'storeAssignment'])->name('assignments.store');
        Route::post('/assignments/{assignment}/end', [GroupOrganizationController::class, 'endAssignment'])->name('assignments.end');
        Route::post('/reorg-drafts', [GroupOrganizationController::class, 'storeUnitReorgDraft'])->name('reorg.store');
        Route::post('/reorg-drafts/{draft}/approve', [GroupOrganizationController::class, 'approveUnitReorgDraft'])->name('reorg.approve');
        Route::post('/seasons/{season}/close', [ManagementController::class, 'closeSeason'])->name('seasons.close');

        Route::get('/people', [GroupOrganizationController::class, 'people'])->name('people.index');
        Route::post('/people', [GroupOrganizationController::class, 'storePerson'])->name('people.store');
        Route::get('/people/{person}', [GroupOrganizationController::class, 'showPerson'])->name('people.show');
        Route::post('/people/{person}/status', [GroupOrganizationController::class, 'changePersonStatus'])->name('people.status');
        Route::post('/people/{person}/team', [GroupOrganizationController::class, 'assignPersonTeam'])->name('people.team');
        Route::post('/people/{person}/guardians', [GroupOrganizationController::class, 'linkGuardian'])->name('people.guardians.link');
        Route::post('/people/{person}/support-plans', [GroupOrganizationController::class, 'storeSupportPlan'])->middleware('feature:M40')->name('people.support-plans.store');

        Route::get('/settings', [GroupOrganizationController::class, 'settings'])->name('settings');
        Route::post('/settings/drafts', [GroupOrganizationController::class, 'storeSettingDraft'])->name('settings.drafts.store');
        Route::post('/settings/drafts/{draft}/approve', [GroupOrganizationController::class, 'approveSettingDraft'])->name('settings.drafts.approve');

        Route::get('/education', [ManagementController::class, 'education'])->name('education');
        Route::post('/aspects', [EducationHubController::class, 'storeAspect'])->middleware('feature:M12')->name('aspects.store');
        Route::post('/curricula', [EducationHubController::class, 'storeCurriculum'])->middleware('feature:M12')->name('curricula.store');
        Route::post('/curricula/{curriculum}/publish', [EducationHubController::class, 'publishCurriculum'])->middleware('feature:M12')->name('curricula.publish');
        Route::post('/curricula/levels', [EducationHubController::class, 'storeLevel'])->middleware('feature:M12')->name('curricula.levels.store');
        Route::post('/skills', [EducationHubController::class, 'storeSkill'])->middleware('feature:M12')->name('skills.store');
        Route::post('/badges', [EducationHubController::class, 'storeBadge'])->middleware('feature:M20')->name('badges.store');
        Route::post('/ceremonies', [EducationHubController::class, 'storeCeremony'])->middleware('feature:M19')->name('ceremonies.store');
        Route::post('/nominations/{nomination}/deliver', [EducationHubController::class, 'deliverInCeremony'])->middleware('feature:M19')->name('nominations.deliver');

        Route::post('/plans', [ManagementController::class, 'storePlan'])
            ->middleware('feature:M14')
            ->name('plans.store');
        Route::get('/plans/{plan}', [EducationHubController::class, 'showPlan'])
            ->middleware('feature:M14')
            ->name('plans.show');
        Route::post('/plans/{plan}/objectives', [EducationHubController::class, 'storePlanObjective'])
            ->middleware('feature:M14')
            ->name('plans.objectives.store');
        Route::post('/plans/{plan}/items', [EducationHubController::class, 'storePlanItem'])
            ->middleware('feature:M14')
            ->name('plans.items.store');
        Route::post('/plans/{plan}/approve', [ManagementController::class, 'approvePlan'])
            ->middleware('feature:M14')
            ->name('plans.approve');
        Route::post('/plans/{plan}/return', [EducationHubController::class, 'returnPlanForRevision'])
            ->middleware('feature:M14')
            ->name('plans.return');
        Route::post('/plans/{plan}/projection/preview', [EducationHubController::class, 'previewProjection'])
            ->middleware('feature:M15')
            ->name('plans.projection.preview');
        Route::post('/plans/{plan}/projection/commit', [EducationHubController::class, 'commitProjection'])
            ->middleware('feature:M15')
            ->name('plans.projection.commit');
        Route::post('/certificates', [ManagementController::class, 'issueCertificate'])
            ->middleware('feature:M34')
            ->name('certificates.store');
        Route::post('/certificates/{certificate}/replace', [EducationHubController::class, 'replaceCertificate'])
            ->middleware('feature:M34')
            ->name('certificates.replace');

        Route::get('/operations', [ManagementController::class, 'operations'])->name('operations');
        Route::post('/fees', [ManagementController::class, 'storeFeeDefinition'])
            ->middleware('feature:M28')
            ->name('fees.store');
        Route::post('/dues/{due}/exemptions', [FieldOpsController::class, 'grantExemption'])
            ->middleware('feature:M28')
            ->name('dues.exemptions.store');
        Route::post('/payments/{submission}/verify', [ManagementController::class, 'verifyPayment'])
            ->middleware('feature:M28')
            ->name('payments.verify');
        Route::post('/payments/{submission}/reject', [FieldOpsController::class, 'rejectPayment'])
            ->middleware('feature:M28')
            ->name('payments.reject');
        Route::post('/treasuries', [FieldOpsController::class, 'storeTreasury'])
            ->middleware('feature:M27')
            ->name('treasuries.store');
        Route::post('/transactions', [FieldOpsController::class, 'storeTransaction'])
            ->middleware('feature:M27')
            ->name('transactions.store');
        Route::post('/transactions/{transaction}/reverse', [FieldOpsController::class, 'reverseTransaction'])
            ->middleware('feature:M27')
            ->name('transactions.reverse');
        Route::post('/budgets', [FieldOpsController::class, 'storeBudget'])
            ->middleware('feature:M27')
            ->name('budgets.store');
        Route::post('/donations', [FieldOpsController::class, 'storeDonation'])
            ->middleware('feature:M27')
            ->name('donations.store');
        Route::post('/purchases', [FieldOpsController::class, 'storePurchaseRequest'])
            ->middleware('feature:M31')
            ->name('purchases.store');
        Route::post('/purchases/{purchase}/advance', [FieldOpsController::class, 'advancePurchaseStatus'])
            ->middleware('feature:M31')
            ->name('purchases.advance');
        Route::post('/cash-advances', [FieldOpsController::class, 'storeCashAdvance'])
            ->middleware('feature:M31')
            ->name('advances.store');
        Route::post('/cash-advances/{advance}/settle', [FieldOpsController::class, 'settleAdvance'])
            ->middleware('feature:M31')
            ->name('advances.settle');

        Route::post('/inventory', [ManagementController::class, 'storeInventoryItem'])
            ->middleware('feature:M29')
            ->name('inventory.store');
        Route::post('/custody/issue', [FieldOpsController::class, 'issueCustody'])
            ->middleware('feature:M29')
            ->name('custody.issue');
        Route::post('/custody/{custody}/return', [FieldOpsController::class, 'returnCustody'])
            ->middleware('feature:M29')
            ->name('custody.return');
        Route::post('/maintenance', [FieldOpsController::class, 'storeMaintenance'])
            ->middleware('feature:M29')
            ->name('maintenance.store');
        Route::post('/maintenance/{maintenance}/complete', [FieldOpsController::class, 'completeMaintenance'])
            ->middleware('feature:M29')
            ->name('maintenance.complete');
        Route::post('/inventory-audits', [FieldOpsController::class, 'storeInventoryAudit'])
            ->middleware('feature:M29')
            ->name('inventory-audits.store');
        Route::post('/uniforms/{uniform}/deliver', [FieldOpsController::class, 'deliverUniform'])
            ->middleware('feature:M30')
            ->name('uniforms.deliver');

        Route::post('/camps', [ManagementController::class, 'storeCamp'])
            ->middleware('feature:M22')
            ->name('camps.store');
        Route::post('/competitions', [FieldOpsController::class, 'storeCompetition'])
            ->middleware('feature:M23')
            ->name('competitions.store');
        Route::post('/competitions/{competition}/score', [FieldOpsController::class, 'scoreCompetition'])
            ->middleware('feature:M23')
            ->name('competitions.score');
        Route::post('/competitions/{competition}/objections', [FieldOpsController::class, 'storeObjection'])
            ->middleware('feature:M23')
            ->name('competitions.objections.store');
        Route::post('/objections/{objection}/resolve', [FieldOpsController::class, 'resolveObjection'])
            ->middleware('feature:M23')
            ->name('objections.resolve');

        Route::post('/service-projects', [FieldOpsController::class, 'storeServiceProject'])
            ->middleware('feature:M24')
            ->name('service-projects.store');
        Route::post('/service-projects/{project}/hours', [FieldOpsController::class, 'logServiceHours'])
            ->middleware('feature:M24')
            ->name('service-projects.hours');

        Route::post('/qualifications/{qualification}/review', [FieldOpsController::class, 'reviewQualification'])
            ->middleware('feature:M25')
            ->name('qualifications.review');
        Route::post('/courses', [FieldOpsController::class, 'storeCourse'])
            ->middleware('feature:M25')
            ->name('courses.store');
        Route::post('/courses/{course}/enroll', [FieldOpsController::class, 'enrollCourse'])
            ->middleware('feature:M25')
            ->name('courses.enroll');
        Route::post('/enrollments/{enrollment}/complete', [FieldOpsController::class, 'completeCourseEnrollment'])
            ->middleware('feature:M25')
            ->name('enrollments.complete');

        Route::post('/councils', [FieldOpsController::class, 'storeCouncil'])
            ->middleware('feature:M26')
            ->name('councils.store');
        Route::post('/councils/{council}/meetings', [FieldOpsController::class, 'storeCouncilMeeting'])
            ->middleware('feature:M26')
            ->name('councils.meetings.store');
        Route::post('/council-meetings/{meeting}/decisions', [FieldOpsController::class, 'storeCouncilDecision'])
            ->middleware('feature:M26')
            ->name('councils.decisions.store');
        Route::post('/council-decisions/{decision}/to-task', [FieldOpsController::class, 'convertDecisionToTask'])
            ->middleware('feature:M26')
            ->name('councils.decisions.to-task');

        Route::post('/risk-assessments', [FieldOpsController::class, 'storeRiskAssessment'])
            ->middleware('feature:M32')
            ->name('risks.store');
        Route::post('/incidents', [FieldOpsController::class, 'storeIncidentReport'])
            ->middleware('feature:M32')
            ->name('incidents.store');
        Route::post('/library', [FieldOpsController::class, 'storeLibraryItem'])
            ->middleware('feature:M33')
            ->name('library.store');
        Route::post('/archive', [FieldOpsController::class, 'storeArchiveItem'])
            ->middleware('feature:M33')
            ->name('archive.store');
        Route::post('/announcements', [FieldOpsController::class, 'storeAnnouncement'])
            ->middleware('feature:M35')
            ->name('announcements.store');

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
        Route::post('/meetings/{meeting}/segments', [LeaderController::class, 'addSegment'])
            ->middleware('feature:M06,meeting')
            ->name('meetings.segments.store');
        Route::post('/meetings/{meeting}/external', [LeaderController::class, 'addExternalParticipant'])
            ->middleware('feature:M06,meeting')
            ->name('meetings.external.store');
        Route::post('/meetings/{meeting}/close', [LeaderController::class, 'closeMeeting'])
            ->middleware('feature:M06,meeting')
            ->name('meetings.close');
        Route::post('/meetings/{meeting}/open-attendance', [LeaderController::class, 'openAttendance'])
            ->middleware('feature:M07,meeting')
            ->name('meetings.open-attendance');
        Route::post('/attendance/{session}/record', [LeaderController::class, 'recordAttendance'])->name('attendance.record');
        Route::post('/attendance/{session}/mark-remaining', [LeaderController::class, 'markRemainingAttendance'])->name('attendance.mark-remaining');
        Route::post('/attendance/{session}/sync-offline', [LeaderController::class, 'syncOfflineAttendance'])->name('attendance.sync-offline');
        Route::post('/attendance-records/{record}/correct', [LeaderController::class, 'correctAttendance'])->name('attendance.correct');
        Route::post('/attendance/{session}/close', [LeaderController::class, 'closeAttendance'])->name('attendance.close');
        Route::post('/absence-followups/{followup}/update', [LeaderController::class, 'updateAbsenceFollowup'])->name('followups.update');
        Route::post('/meetings/{meeting}/roll-call', [LeaderController::class, 'startRollCall'])
            ->middleware('feature:M07,meeting')
            ->name('meetings.roll-call');
        Route::post('/roll-call/{entry}/verify', [LeaderController::class, 'verifyRollCallEntry'])->name('roll-call.verify');
        Route::post('/attendance/{session}/handover', [LeaderController::class, 'verifyHandover'])->name('attendance.handover');
        Route::post('/segments/{segment}/update', [LeaderController::class, 'updateSegment'])->name('segments.update');
        Route::post('/meetings/{meeting}/cancel', [LeaderController::class, 'cancelMeeting'])->name('meetings.cancel');
        Route::post('/inspection-items/{item}/to-task', [LeaderController::class, 'convertInspectionItem'])
            ->middleware('feature:M38')
            ->name('inspection-items.to-task');
        Route::get('/profile', [LeaderController::class, 'profile'])->name('profile');
        Route::post('/profile/qualifications', [LeaderController::class, 'submitQualification'])->middleware('feature:M25')->name('profile.qualifications.store');
        Route::post('/evaluations', [LeaderController::class, 'evaluateSkill'])
            ->middleware('feature:M18')
            ->name('evaluations.store');
        Route::post('/evaluations/{evaluation}/approve-draft', [EducationHubController::class, 'approveDraftEvaluation'])
            ->middleware('feature:M18')
            ->name('evaluations.approve-draft');
        Route::post('/evaluations/batch', [EducationHubController::class, 'batchEvaluate'])
            ->middleware('feature:M18')
            ->name('evaluations.batch');
        Route::post('/evaluations/{evaluation}/correct', [EducationHubController::class, 'correctEvaluation'])
            ->middleware('feature:M18')
            ->name('evaluations.correct');
        Route::post('/meetings/{meeting}/therapeutic', [EducationHubController::class, 'createTherapeutic'])
            ->middleware('feature:M18,meeting')
            ->name('meetings.therapeutic');
        Route::post('/excuses/{excuse}/approve', [LeaderController::class, 'approveExcuse'])->name('excuses.approve');
        Route::post('/meetings/{meeting}/inspection', [LeaderController::class, 'storeInspection'])
            ->middleware('feature:M38,meeting')
            ->name('meetings.inspection');

        Route::get('/tasks', [LeaderController::class, 'tasks'])
            ->middleware('feature:M16')
            ->name('tasks');
        Route::post('/tasks', [EducationHubController::class, 'storeManualTask'])
            ->middleware('feature:M16')
            ->name('tasks.store');
        Route::post('/tasks/{task}/preparation', [EducationHubController::class, 'storePreparation'])
            ->middleware('feature:M16')
            ->name('tasks.preparation');
        Route::post('/preparations/{preparation}/review', [EducationHubController::class, 'reviewPreparation'])
            ->middleware('feature:M17')
            ->name('preparations.review');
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
        Route::post('/requests/correction', [MemberPortalController::class, 'requestCorrection'])->name('requests.correction');
        Route::post('/cards/{card}/report-lost', [MemberPortalController::class, 'reportLostCard'])
            ->middleware('feature:M04')
            ->name('cards.report-lost');
        Route::post('/patrol/tasks', [MemberPortalController::class, 'proposePatrolTask'])->name('patrol.tasks.store');
    });
