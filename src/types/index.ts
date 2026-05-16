// ============================================================
// Core Entity Types
// ============================================================

export type Gender = 'male' | 'female';
export type MaritalStatus = 'single' | 'married' | 'widowed' | 'divorced';
export type PersonStatus = 'active' | 'inactive' | 'transferred' | 'deceased';
export type VisitStatus = 'visited' | 'pending' | 'overdue' | 'never';
export type ConfessionStatus = 'regular' | 'irregular' | 'not_confessing';
export type FollowupType = 'visit' | 'call' | 'message' | 'prayer' | 'sacrament' | 'crisis' | 'confession';

export interface FamilyMember {
  personId: string; // Linking to Person.id (p id)
  relation: string;
  relationAr: string;
}

export interface FollowupNote {
  id: string;
  personId: string;
  servantId: string;
  servantNameAr: string;
  servantNameEn: string;
  type: FollowupType;
  date: string; // ISO string
  notes: string;
  notesAr: string;
  priority: 'high' | 'normal';
  nextAction?: string;
  nextActionAr?: string;
  nextActionDate?: string;
}

export interface Person {
  id: string;
  nameAr: string;
  nameEn: string;
  gender: Gender;
  birthDate: string; // ISO string
  phone: string;
  altPhone?: string;
  email?: string;
  address: string;
  addressAr: string;
  neighborhood: string;
  neighborhoodAr: string;
  maritalStatus: MaritalStatus;
  job: string;
  jobAr: string;
  education: string;
  educationAr: string;
  servantId: string;
  servantNameAr: string;
  servantNameEn: string;

  // Church & Education Info
  churchNameAr?: string;
  churchNameEn?: string;
  transportationMethodAr?: string;
  transportationMethodEn?: string;
  hobbiesAr?: string;
  hobbiesEn?: string;
  schoolNameAr?: string;
  schoolNameEn?: string;
  degreeAr?: string;
  degreeEn?: string;
  universityMajorAr?: string;
  universityMajorEn?: string;

  // Service Info
  servesInMinistry: boolean;
  ministryNameAr?: string;
  ministryNameEn?: string;
  servedInServiceAr?: string;
  servedInServiceEn?: string;

  // Family & Health Info
  familyCount: number;
  parentalRelationshipAr?: string;
  comesWithFamily: boolean;
  takesRegularMedication: boolean;
  medicationDetailsAr?: string;

  // Spiritual info
  confessionFatherId?: string;
  confessionFatherNameAr?: string;
  confessionFatherNameEn?: string;
  lastConfessionDate?: string;
  attendsFridayMass: boolean;
  lastChurchVisitDate?: string;
  lastFollowupDate?: string;
  lastHomeVisitDate?: string;

  // Family members list (referencing other persons)
  familyMembers: FamilyMember[];

  // Notes & Metadata
  notes?: string;
  notesAr?: string;
  joinDate: string; // ISO string
  avatar?: string;
}

export interface ServantStats {
  assignedCount: number;
  completedCount: number;
  remainingCount: number;
  completionRate: number; // percentage 0-100
}

export interface BirthdayAlert {
  personId: string;
  nameAr: string;
  nameEn: string;
  avatarInitials: string;
  avatarColor: string;
  birthday: string; // ISO date
  daysRemaining: number;
}

export interface FollowupNoteExtended extends FollowupNote {
  isEditable: boolean; // true if authored by current servant
}

export interface Servant {
  id: string;
  nameAr: string;
  nameEn: string;
  phone: string;
  altPhone?: string;
  email?: string;
  avatarInitials: string;
  avatarColor: string;
  
  // Tracking fields
  assignedCount: number;
  visitedCount: number;
  pendingCount: number;
  overdueCount: number;
  lastActivityDate: string;

  // Personal Info
  gender: Gender;
  birthDate: string;
  maritalStatus: MaritalStatus;
  address: string;
  addressAr: string;
  neighborhood: string;
  neighborhoodAr: string;
  education: string;
  educationAr: string;
  job: string;
  jobAr: string;

  // Church & Education Info
  churchNameAr?: string;
  churchNameEn?: string;
  transportationMethodAr?: string;
  transportationMethodEn?: string;
  hobbiesAr?: string;
  hobbiesEn?: string;
  schoolNameAr?: string;
  schoolNameEn?: string;
  degreeAr?: string;
  degreeEn?: string;
  universityMajorAr?: string;
  universityMajorEn?: string;

  // Service Info
  servesInMinistry: boolean;
  ministryNameAr?: string;
  ministryNameEn?: string;
  servedInServiceAr?: string;
  servedInServiceEn?: string;

  // Family & Health Info
  familyCount: number;
  parentalRelationshipAr?: string;
  comesWithFamily: boolean;
  takesRegularMedication: boolean;
  medicationDetailsAr?: string;

  // Spiritual info
  servantId?: string; // The servant/priest who follows up this servant
  confessionFatherId?: string;
  confessionFatherNameAr?: string;
  confessionFatherNameEn?: string;
  lastConfessionDate?: string;
  lastFollowupDate?: string;
  attendsFridayMass: boolean;

  // Family members list (referencing other persons)
  familyMembers: FamilyMember[];

  // Notes & Metadata
  notes?: string;
  notesAr?: string;
  joinDate: string; // ISO string
}

export interface Priest {
  id: string;
  nameAr: string;
  nameEn: string;
  phone: string;
  email?: string;
  avatarInitials: string;
  avatarColor: string;
  churchNameAr: string;
  churchNameEn: string;
  lastLogin?: string;
}

export interface Assignment {
  id: string;
  personId: string;
  personNameAr: string;
  personNameEn: string;
  servantId: string;
  servantNameAr: string;
  servantNameEn: string;
  assignedDate: string;
  notes?: string;
}

export type TaskType = 'followup' | 'confession';
export type TaskStatus = 'pending' | 'completed' | 'cancelled';

export interface TaskAssignment {
  id: string;
  type: TaskType;
  personId: string;
  servantId: string;
  assignedBy: string; // Priest ID
  assignedDate: string;
  dueDate: string;
  status: TaskStatus;
  notesAr?: string;
  notesEn?: string;
}

// ============================================================
// Dashboard / Statistics Types
// ============================================================

export interface StatsData {
  totalPeople: number;
  totalServants: number;
  visitedThisMonth: number;
  overdueVisits: number;
  notConfessing: number;
  missedFridayMass: number;
  totalFollowups: number;
  newThisMonth: number;
}

export interface ChurchStats {
  totalFollowupsMonth: number;
  urgentNotesCount: number;
  normalNotesCount: number;
  uncontacted30DaysCount: number;
}

export interface AlertItem {
  id: string;
  personId: string;
  personNameAr: string;
  personNameEn: string;
  servantId: string;
  servantNameAr: string;
  servantNameEn: string;
  type: 'overdue_visit' | 'missed_mass' | 'no_confession' | 'crisis';
  daysSince: number;
  severity: 'low' | 'medium' | 'high';
}

// ============================================================
// Language / Translation Types
// ============================================================

export type Language = 'ar' | 'en';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'rtl' | 'ltr';
  isRTL: boolean;
}

// ============================================================
// Filter / Pagination Types
// ============================================================

export interface PeopleFilters {
  search: string;
  neighborhood: string;
  servant: string;
  visitStatus: string;
  confessionStatus: string;
  gender: string;
  status: string;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}

export interface AssignmentFilters {
  search: string;
  status: 'all' | 'completed' | 'pending';
  contactType: 'all' | FollowupType;
  gender: 'all' | Gender;
  ageGroup: string;
}
