<?php

namespace App\Services;

use App\Enums\AttendanceStatus;
use App\Enums\RoleKey;
use App\Models\AbsenceFollowup;
use App\Models\AgeStage;
use App\Models\AttendanceRecord;
use App\Models\Camp;
use App\Models\Competition;
use App\Models\CouncilDecision;
use App\Models\Curriculum;
use App\Models\CustodyRecord;
use App\Models\EducationalPlan;
use App\Models\FinancialTransaction;
use App\Models\InventoryItem;
use App\Models\LeaderQualification;
use App\Models\MemberDue;
use App\Models\MemberSkillProgress;
use App\Models\OperationalTask;
use App\Models\PromotionNomination;
use App\Models\SafeguardingReport;
use App\Models\ScoutMeeting;
use App\Models\ScoutMembership;
use App\Models\Season;
use App\Models\ServiceProject;
use App\Models\SystemBackup;
use App\Models\SystemIncident;
use App\Models\TransferProposal;
use App\Models\Unit;
use App\Models\User;

class ReportEngineService
{
    public function __construct(
        private FeatureRegistryService $features,
        private AuthorizationScopeService $scope,
    ) {}

    /**
     * All 23 Reports catalog from Specification Section 74.
     *
     * @return list<array<string, mixed>>
     */
    public function availableReports(User $actor): array
    {
        $unitIds = $this->scope->authorizedUnitIds($actor);

        return [
            $this->buildReport('memberships', 'العضويات', 'ORG', fn (): array => [
                'active' => ScoutMembership::where('is_current', true)->whereIn('unit_id', $unitIds)->where('status', 'active')->count(),
                'new_applicants' => ScoutMembership::where('is_current', true)->whereIn('unit_id', $unitIds)->where('status', 'new_applicant')->count(),
                'on_leave' => ScoutMembership::where('is_current', true)->whereIn('unit_id', $unitIds)->where('status', 'temporary_leave')->count(),
                'withdrawn' => ScoutMembership::where('is_current', true)->whereIn('unit_id', $unitIds)->where('status', 'withdrawn')->count(),
            ]),
            $this->buildReport('formations', 'التشكيلات', 'ORG', fn (): array => [
                'stages' => AgeStage::where('status', 'active')->count(),
                'units' => Unit::whereIn('id', $unitIds)->where('status', 'active')->count(),
                'capacity_total' => (int) Unit::whereIn('id', $unitIds)->sum('capacity'),
            ]),
            $this->buildReport('ages_transitions', 'الأعمار والنقل', 'M21', fn (): array => [
                'nominated' => TransferProposal::where('status', 'nominated')->count(),
                'needs_decision' => TransferProposal::where('status', 'needs_decision')->count(),
                'scheduled' => TransferProposal::where('status', 'scheduled')->count(),
                'executed' => TransferProposal::where('status', 'executed')->count(),
            ]),
            $this->buildReport('attendance', 'الحضور والانصراف', 'M07', function () use ($unitIds): array {
                $q = AttendanceRecord::whereHas('session.meeting', fn ($mq) => $mq->whereIn('unit_id', $unitIds));
                $expected = (clone $q)->where('expected', true)->count();
                $present = (clone $q)->whereIn('status', [AttendanceStatus::PresentOnTime->value, AttendanceStatus::Late->value, AttendanceStatus::LeftEarly->value, AttendanceStatus::PartiallyPresent->value])->count();

                return [
                    'expected_denominator' => $expected,
                    'present' => $present,
                    'rate_pct' => $expected > 0 ? round(($present / $expected) * 100, 1) : null,
                ];
            }),
            $this->buildReport('absence_followups', 'متابعة الغياب', 'M07', fn (): array => [
                'open' => AbsenceFollowup::whereIn('unit_id', $unitIds)->where('status', 'open')->count(),
                'contacted' => AbsenceFollowup::whereIn('unit_id', $unitIds)->where('status', 'contacted')->count(),
                'closed' => AbsenceFollowup::whereIn('unit_id', $unitIds)->where('status', 'closed')->count(),
            ]),
            $this->buildReport('annual_plan', 'الخطة السنوية', 'M14', fn (): array => [
                'plans_count' => EducationalPlan::whereIn('level', ['group', 'group_annual'])->count(),
                'approved' => EducationalPlan::where('status', 'approved')->count(),
            ]),
            $this->buildReport('curriculum_coverage', 'تغطية المنهج', 'M12', fn (): array => [
                'published_curricula' => Curriculum::where('status', 'published')->count(),
            ]),
            $this->buildReport('individual_progress', 'التقدم الفردي', 'M18', fn (): array => [
                'skills_mastered' => MemberSkillProgress::where('current_status', 'mastered')->count(),
                'needs_practice' => MemberSkillProgress::where('current_status', 'needs_practice')->count(),
            ]),
            $this->buildReport('training_needs', 'احتياجات التدريب', 'M18', fn (): array => [
                'skills_needing_reeval' => MemberSkillProgress::where('current_status', 'needs_reeval')->count(),
            ]),
            $this->buildReport('promotions', 'الترقيات', 'M19', fn (): array => [
                'pending' => PromotionNomination::where('nomination_type', 'stage_level')->whereIn('status', ['nominated', 'under_review'])->count(),
                'approved' => PromotionNomination::where('nomination_type', 'stage_level')->where('status', 'approved')->count(),
            ]),
            $this->buildReport('badges', 'الشارات', 'M20', fn (): array => [
                'approved' => PromotionNomination::where('nomination_type', 'badge')->where('status', 'approved')->count(),
                'awaiting_stock' => PromotionNomination::where('nomination_type', 'badge')->where('delivery_status', 'awaiting_stock')->count(),
            ]),
            $this->buildReport('tasks', 'المهام', 'M16', fn (): array => [
                'open' => OperationalTask::whereIn('unit_id', $unitIds)->whereNotIn('status', ['approved_completed', 'cancelled'])->count(),
                'completed' => OperationalTask::whereIn('unit_id', $unitIds)->where('status', 'approved_completed')->count(),
            ]),
            $this->buildReport('leaders_training', 'القادة والتأهيل', 'M25', fn (): array => [
                'submitted' => LeaderQualification::where('status', 'submitted')->count(),
                'approved' => LeaderQualification::where('status', 'approved')->count(),
            ]),
            $this->buildReport('meetings', 'الاجتماعات', 'M06', fn (): array => [
                'scheduled' => ScoutMeeting::whereIn('unit_id', $unitIds)->whereIn('status', ['approved', 'scheduled', 'ready'])->count(),
                'closed' => ScoutMeeting::whereIn('unit_id', $unitIds)->where('status', 'closed')->count(),
            ]),
            $this->buildReport('camps', 'المعسكرات', 'M22', fn (): array => [
                'active' => Camp::whereNotIn('status', ['closed', 'archived'])->count(),
                'closed' => Camp::where('status', 'closed')->count(),
            ]),
            $this->buildReport('competitions', 'المسابقات', 'M23', fn (): array => [
                'active' => Competition::whereNot('status', 'closed')->count(),
            ]),
            $this->buildReport('community_service', 'خدمة المجتمع', 'M24', fn (): array => [
                'projects' => ServiceProject::count(),
            ]),
            $this->buildReport('councils', 'المجالس والقرارات', 'M26', fn (): array => [
                'open_decisions' => CouncilDecision::whereIn('status', ['open', 'in_progress'])->count(),
                'completed_decisions' => CouncilDecision::where('status', 'completed')->count(),
            ]),
            $this->buildReport('finance', 'المالية والاشتراكات', 'M27', fn (): array => [
                'income_settled' => (float) FinancialTransaction::where('tx_type', 'income')->where('status', 'settled')->sum('amount'),
                'expense_settled' => (float) FinancialTransaction::where('tx_type', 'expense')->where('status', 'settled')->sum('amount'),
                'dues_unpaid' => (float) MemberDue::whereIn('status', ['unpaid', 'partial'])->get()->sum(fn (MemberDue $d): float => $d->remainingAmount()),
            ]),
            $this->buildReport('inventory', 'المخازن والعهدة', 'M29', fn (): array => [
                'items_count' => InventoryItem::where('is_archived', false)->count(),
                'open_custodies' => CustodyRecord::whereIn('status', ['issued', 'partially_returned', 'overdue'])->count(),
            ]),
            $this->buildReport('safeguarding_summary', 'ملخص الحماية (مجمع ومقيد)', 'CORE', fn (): array => [
                'total_reports_aggregate' => $actor->hasAnyRole([RoleKey::SafeguardingOfficer, RoleKey::SuperAdmin, RoleKey::GroupLeader])
                    ? SafeguardingReport::count()
                    : 'مقيد الصلاحية',
            ]),
            $this->buildReport('season_summary', 'التقرير السنوي للموسم', 'ORG', fn (): array => [
                'active_season' => Season::where('status', 'active')->value('name_ar') ?? 'لا يوجد موسم نشط',
            ]),
            $this->buildReport('system_health', 'حالة النظام', 'OPS', fn (): array => [
                'backups_count' => SystemBackup::count(),
                'open_incidents' => SystemIncident::where('status', 'open')->count(),
            ]),
        ];
    }

    /**
     * @param  callable(): array<string, mixed>  $dataResolver
     * @return array<string, mixed>
     */
    private function buildReport(string $key, string $titleAr, string $featureCode, callable $dataResolver): array
    {
        $enabled = $this->features->isEnabled($featureCode);

        return [
            'key' => $key,
            'title_ar' => $titleAr,
            'feature_code' => $featureCode,
            'enabled' => $enabled,
            'metrics' => $enabled ? $dataResolver() : ['status' => 'ميزة غير مفعلة'],
        ];
    }
}
