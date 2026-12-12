<?php

namespace App\Enums;

enum RoleKey: string
{
    case SuperAdmin = 'super_admin';
    case GroupLeader = 'group_leader';
    case Deputy = 'deputy';
    case EducationalOfficer = 'educational_officer';
    case AdminOfficer = 'admin_officer';
    case FinancialOfficer = 'financial_officer';
    case Quartermaster = 'quartermaster';
    case SafeguardingOfficer = 'safeguarding_officer';
    case TrainingOfficer = 'training_officer';
    case MediaOfficer = 'media_officer';
    case UnitLeader = 'unit_leader';
    case AssistantLeader = 'assistant_leader';
    case AspectLeader = 'aspect_leader';
    case Trainer = 'trainer';
    case PatrolLeader = 'patrol_leader';
    case PatrolDeputy = 'patrol_deputy';
    case CampLeader = 'camp_leader';
    case AttendanceOfficer = 'attendance_officer';
    case CouncilOfficer = 'council_officer';
    case CommitteeMember = 'committee_member';
    case Parent = 'parent';
    case Member = 'member';

    public function label(): string
    {
        return match ($this) {
            self::SuperAdmin => 'السوبر أدمن',
            self::GroupLeader => 'قائد المجموعة',
            self::Deputy => 'نائب قائد المجموعة',
            self::EducationalOfficer => 'المسؤول التربوي',
            self::AdminOfficer => 'المسؤول الإداري',
            self::FinancialOfficer => 'المسؤول المالي',
            self::Quartermaster => 'أمين العهدة',
            self::SafeguardingOfficer => 'مسؤول الحماية',
            self::TrainingOfficer => 'مسؤول التأهيل',
            self::MediaOfficer => 'مسؤول الإعلام',
            self::UnitLeader => 'قائد وحدة',
            self::AssistantLeader => 'مساعد قائد وحدة',
            self::AspectLeader => 'قائد جانب',
            self::Trainer => 'مدرب مكلف',
            self::PatrolLeader => 'عريف طليعة / رئيس سداسية',
            self::PatrolDeputy => 'نائب عريف / نائب رئيس سداسية',
            self::CampLeader => 'قائد معسكر',
            self::AttendanceOfficer => 'مسؤول حضور',
            self::CouncilOfficer => 'أمين/مسؤول مجلس',
            self::CommitteeMember => 'عضو لجنة',
            self::Parent => 'ولي أمر',
            self::Member => 'كشاف / فرد',
        };
    }

    public function portal(): PortalType
    {
        return match ($this) {
            self::SuperAdmin => PortalType::SuperAdmin,
            self::GroupLeader, self::Deputy => PortalType::Management,
            self::EducationalOfficer, self::AdminOfficer, self::FinancialOfficer,
            self::Quartermaster, self::SafeguardingOfficer, self::TrainingOfficer,
            self::MediaOfficer, self::UnitLeader, self::AssistantLeader,
            self::AspectLeader, self::Trainer, self::CampLeader,
            self::AttendanceOfficer, self::CouncilOfficer, self::CommitteeMember => PortalType::Leader,
            self::Parent => PortalType::Parent,
            self::PatrolLeader, self::PatrolDeputy, self::Member => PortalType::Member,
        };
    }

    public function isSpecialist(): bool
    {
        return in_array($this, [
            self::EducationalOfficer,
            self::AdminOfficer,
            self::FinancialOfficer,
            self::Quartermaster,
            self::SafeguardingOfficer,
            self::TrainingOfficer,
            self::MediaOfficer,
            self::CampLeader,
            self::AttendanceOfficer,
            self::CouncilOfficer,
        ], true);
    }
}
