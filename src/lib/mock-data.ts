import type { Person, Servant, FollowupNote, StatsData, AlertItem, Priest, ChurchStats, TaskAssignment } from '@/types';
import { getVisitStatus, getConfessionStatus, getPersonStatus } from './person-utils';
import { calculateAge, getDaysUntilBirthday } from './date-utils';

// ── Servants ──────────────────────────────────────────────────────────────
export const mockServants: Servant[] = [
  { 
    id: 's1',
    nameAr: 'الأب بيشوي', nameEn: 'Fr. Pishoy',
    phone: '01001000001',
    altPhone: '01221000001',
    avatarInitials: 'بش', 
    avatarColor: '#4A235A', 
    assignedCount: 12, 
    visitedCount: 10, 
    pendingCount: 1, 
    overdueCount: 1, 
    lastActivityDate: '2025-05-01', 
    gender: 'male', 
    birthDate: '1970-05-15', 
    maritalStatus: 'married', 
    address: '12 Church St, Maadi', addressAr: '12 شارع الكنيسة، المعادي', 
    neighborhood: 'Maadi', neighborhoodAr: 'المعادي', 
    education: 'Theological Seminary', educationAr: 'الكلية الإكليريكية', 
    schoolNameAr: 'الكلية الإكليريكية بالعباسية',
    job: 'Priest', jobAr: 'كاهن', 
    churchNameAr: 'كنيسة الشهيد العظيم مارجرجس', churchNameEn: 'St. George Church',
    transportationMethodAr: 'سيارة خاصة', transportationMethodEn: 'Private Car',
    hobbiesAr: 'القراءة والبحث اللاهوتي', hobbiesEn: 'Reading and Theological Research',
    servesInMinistry: true,
    ministryNameAr: 'خدمة الكهنة', ministryNameEn: 'Priests Ministry',
    servedInServiceAr: 'خدمة الرعاة', servedInServiceEn: 'Pastors Service',
    takesRegularMedication: true, medicationDetailsAr: 'علاج ضغط',
    familyCount: 4,
    parentalRelationshipAr: 'مستقرة',
    comesWithFamily: true,
    lastConfessionDate: '2025-04-15', 
    lastFollowupDate: '2025-05-01',
    attendsFridayMass: true, 
    familyMembers: [
      { personId: 'p2', relation: 'daughter', relationAr: 'ابنة' }
    ],
    joinDate: '2000-01-01'
  },
  { 
    id: 's2', 
    nameAr: 'الأب رويس', nameEn: 'Fr. Reweis', 
    phone: '01001000002', 
    avatarInitials: 'رو', 
    avatarColor: '#4A235A', 
    assignedCount: 10, 
    visitedCount: 7, 
    pendingCount: 2, 
    overdueCount: 1, 
    lastActivityDate: '2025-05-03', 
    gender: 'male', 
    birthDate: '1965-11-20', 
    maritalStatus: 'married', 
    address: '5 Shobra St, Shobra', addressAr: '5 شارع شبرا، شبرا', 
    neighborhood: 'Shobra', neighborhoodAr: 'شبرا', 
    education: 'Theological Seminary', educationAr: 'الكلية الإكليريكية', 
    job: 'Priest', jobAr: 'كاهن', 
    churchNameAr: 'كنيسة السيدة العذراء بشبرا', churchNameEn: 'St. Mary Church',
    transportationMethodAr: 'سيارة خاصة',
    hobbiesAr: 'الوعظ والإرشاد',
    servesInMinistry: true,
    ministryNameAr: 'خدمة الكهنة', ministryNameEn: 'Priests Ministry',
    takesRegularMedication: false,
    familyCount: 3,
    comesWithFamily: true,
    lastConfessionDate: '2025-04-20', 
    attendsFridayMass: true, 
    familyMembers: [],
    joinDate: '1995-05-10'
  },
  { 
    id: 's3', 
    nameAr: 'مينا سمير', nameEn: 'Mina Samir', 
    phone: '01002000003', 
    avatarInitials: 'من', 
    avatarColor: '#4A235A', 
    assignedCount: 8, 
    visitedCount: 5, 
    pendingCount: 2, 
    overdueCount: 1, 
    lastActivityDate: '2025-04-28', 
    gender: 'male', 
    birthDate: '1988-08-10', 
    maritalStatus: 'single', 
    address: '10 Nasr City, Cairo', addressAr: '10 مدينة نصر، القاهرة', 
    neighborhood: 'Nasr City', neighborhoodAr: 'مدينة نصر', 
    education: 'BSc Engineering', educationAr: 'بكالوريوس هندسة', 
    job: 'Engineer', jobAr: 'مهندس', 
    churchNameAr: 'كنيسة الشهيد مارمينا',
    transportationMethodAr: 'ميكروباص',
    hobbiesAr: 'الألحان القبطية',
    servesInMinistry: true,
    ministryNameAr: 'خدمة الشمامسة', ministryNameEn: 'Deacons Ministry',
    takesRegularMedication: false,
    familyCount: 1,
    comesWithFamily: false,
    confessionFatherNameAr: 'الأب بيشوي', 
    lastConfessionDate: '2025-04-10', 
    attendsFridayMass: true, 
    familyMembers: [],
    joinDate: '2010-09-15'
  },
  { 
    id: 's4', 
    nameAr: 'بيتر عزيز', nameEn: 'Peter Aziz', 
    phone: '01003000004', 
    avatarInitials: 'بت', 
    avatarColor: '#4A235A', 
    assignedCount: 7, 
    visitedCount: 6, 
    pendingCount: 1, 
    overdueCount: 0, 
    lastActivityDate: '2025-05-04', 
    gender: 'male', 
    birthDate: '1992-02-25', 
    maritalStatus: 'married', 
    address: '22 Heliopolis, Cairo', addressAr: '22 مصر الجديدة، القاهرة', 
    neighborhood: 'Heliopolis', neighborhoodAr: 'مصر الجديدة', 
    education: 'BSc Commerce', educationAr: 'بكالوريوس تجارة', 
    job: 'Accountant', jobAr: 'محاسب', 
    churchNameAr: 'كنيسة مارجرجس بمصر الجديدة',
    transportationMethodAr: 'أوبر',
    hobbiesAr: 'كرة القدم',
    servesInMinistry: true,
    ministryNameAr: 'خدمة الشباب', ministryNameEn: 'Youth Ministry',
    takesRegularMedication: false,
    familyCount: 2,
    comesWithFamily: true,
    confessionFatherNameAr: 'الأب رويس', 
    lastConfessionDate: '2025-03-15', 
    attendsFridayMass: true, 
    familyMembers: [
      { personId: 'p4', relation: 'wife', relationAr: 'زوجة' }
    ],
    joinDate: '2015-01-20'
  },
  { 
    id: 's5', 
    nameAr: 'مريم فارس', nameEn: 'Mary Fares', 
    phone: '01004000005', 
    avatarInitials: 'مر', 
    avatarColor: '#4A235A', 
    assignedCount: 9, 
    visitedCount: 4, 
    pendingCount: 3, 
    overdueCount: 2, 
    lastActivityDate: '2025-04-20', 
    gender: 'female', 
    birthDate: '1995-07-30', 
    maritalStatus: 'single', 
    address: '15 Dokki St, Giza', addressAr: '15 شارع الدقي، الجيزة', 
    neighborhood: 'Dokki', neighborhoodAr: 'الدقي', 
    education: 'BA Arts', educationAr: 'ليسانس آداب', 
    job: 'Teacher', jobAr: 'مُدرسة', 
    churchNameAr: 'كنيسة رئيس الملائكة ميخائيل',
    transportationMethodAr: 'مترو',
    hobbiesAr: 'الأشغال اليدوية',
    servesInMinistry: true,
    ministryNameAr: 'خدمة ابتدائي', ministryNameEn: 'Primary Ministry',
    takesRegularMedication: false,
    familyCount: 3,
    comesWithFamily: true,
    confessionFatherNameAr: 'الأب بيشوي', 
    lastConfessionDate: '2025-04-05', 
    attendsFridayMass: true, 
    familyMembers: [],
    joinDate: '2018-06-01'
  }
];

export const mockPriest: Priest = {
  id: 'f1',
  nameAr: 'الأب مكسيموس',
  nameEn: 'Fr. Maximus',
  phone: '01234567890',
  email: 'fr.maximus@martyrs.church',
  avatarInitials: 'مك',
  avatarColor: '#4A235A',
  churchNameAr: 'كنيسة مارمينا و البابا كيرلس بام زغيو',
  churchNameEn: 'Martyrs Church',
  lastLogin: '2025-05-11T10:30:00Z',
};

// ── People ────────────────────────────────────────────────────────────────
export const mockPeople: Person[] = [
  {
    id: 'p1', nameAr: 'كيرلس وليم', nameEn: 'Cyril William',
    gender: 'male', birthDate: '1990-05-12',
    phone: '01011111111', altPhone: '01211111111', email: 'cyril@example.com',
    address: '12 شارع الكنيسة، المعادي', addressAr: '12 شارع الكنيسة، المعادي',
    neighborhood: 'Maadi', neighborhoodAr: 'المعادي',
    maritalStatus: 'married', job: 'Engineer', jobAr: 'مهندس',
    education: 'BSc', educationAr: 'بكالوريوس',
    servantId: 's1', servantNameAr: 'الأب بيشوي', servantNameEn: 'Fr. Pishoy',
    churchNameAr: 'كنيسة مارمينا و البابا كيرلس بام زغيو', churchNameEn: 'St. Mina Church',
    transportationMethodAr: 'سيارة خاصة', transportationMethodEn: 'Private Car',
    hobbiesAr: 'القراءة والسباحة', hobbiesEn: 'Reading & Swimming',
    confessionFatherNameAr: 'الأب بيشوي', confessionFatherNameEn: 'Fr. Pishoy',
    servesInMinistry: true, ministryNameAr: 'خدمة الأيتام', ministryNameEn: 'Orphan Ministry',
    servedInServiceAr: 'خدمة الشباب', servedInServiceEn: 'Youth Service',
    familyCount: 4, parentalRelationshipAr: 'ممتازة', comesWithFamily: true,
    takesRegularMedication: false,
    lastConfessionDate: '2025-04-01',
    attendsFridayMass: true, lastChurchVisitDate: '2025-04-30',
    lastFollowupDate: '2025-04-28', lastHomeVisitDate: '2025-04-15',
    familyMembers: [{ personId: 'p2', relation: 'wife', relationAr: 'زوجة' }],
    notes: 'Active in the parish', notesAr: 'نشط في الكنيسة',
    joinDate: '2015-01-10',
  },
  {
    id: 'p2', nameAr: 'مريم ماهر', nameEn: 'Mary Maher',
    gender: 'female', birthDate: '1995-07-22',
    phone: '01033333333', altPhone: '01233333333',
    address: '12 شارع الكنيسة، المعادي', addressAr: '12 شارع الكنيسة، المعادي',
    neighborhood: 'Maadi', neighborhoodAr: 'المعادي',
    maritalStatus: 'married', job: 'Teacher', jobAr: 'معلمة',
    education: 'BA', educationAr: 'بكالوريوس آداب',
    servantId: 's5', servantNameAr: 'مريم فارس', servantNameEn: 'Mary Fares',
    churchNameAr: 'كنيسة مارمينا و البابا كيرلس بام زغيو', churchNameEn: 'St. Mina Church',
    transportationMethodAr: 'مواصلات', transportationMethodEn: 'Public Transport',
    hobbiesAr: 'المشغولات اليدوية', hobbiesEn: 'Handicrafts',
    confessionFatherNameAr: 'الأب بيشوي', confessionFatherNameEn: 'Fr. Pishoy',
    servesInMinistry: false,
    familyCount: 4, parentalRelationshipAr: 'جيدة جداً', comesWithFamily: true,
    takesRegularMedication: true, medicationDetailsAr: 'فيتامينات يومية',
    lastConfessionDate: '2025-01-15',
    attendsFridayMass: false, lastChurchVisitDate: '2025-03-20',
    lastFollowupDate: '2025-03-25', lastHomeVisitDate: '2025-03-10',
    familyMembers: [{ personId: 'p1', relation: 'husband', relationAr: 'زوج' }],
    joinDate: '2018-06-01',
  },
  {
    id: 'p3', nameAr: 'بولس منصور', nameEn: 'Paul Mansour',
    gender: 'male', birthDate: '1988-11-05',
    phone: '01044444444',
    address: '20 شارع شبرا، شبرا', addressAr: '20 شارع شبرا، شبرا',
    neighborhood: 'Shubra', neighborhoodAr: 'شبرا',
    maritalStatus: 'married', job: 'Doctor', jobAr: 'طبيب',
    education: 'MD', educationAr: 'دكتوراه طب',
    servantId: 's2', servantNameAr: 'الأب رويس', servantNameEn: 'Fr. Reweis',
    churchNameAr: 'كنيسة العذراء مريم بشبرا', churchNameEn: 'St. Mary Church',
    transportationMethodAr: 'سيارة خاصة', transportationMethodEn: 'Private Car',
    hobbiesAr: 'القراءة', hobbiesEn: 'Reading',
    confessionFatherNameAr: 'الأب رويس', confessionFatherNameEn: 'Fr. Reweis',
    servesInMinistry: true, ministryNameAr: 'لجنة الصحة', ministryNameEn: 'Health Committee',
    familyCount: 3, parentalRelationshipAr: 'متفاهمين', comesWithFamily: true,
    takesRegularMedication: false,
    lastConfessionDate: '2025-04-10',
    attendsFridayMass: true, lastChurchVisitDate: '2025-05-01',
    lastFollowupDate: '2025-04-30', lastHomeVisitDate: '2025-04-20',
    familyMembers: [],
    joinDate: '2012-03-15',
  },
  {
    id: 'p4', nameAr: 'نيفين أشرف', nameEn: 'Nevine Ashraf',
    gender: 'female', birthDate: '2000-02-14',
    phone: '01055555555',
    address: '8 شارع الجيش، عين شمس', addressAr: '8 شارع الجيش، عين شمس',
    neighborhood: 'Ain Shams', neighborhoodAr: 'عين شمس',
    maritalStatus: 'single', job: 'Student', jobAr: 'طالبة',
    education: 'University', educationAr: 'جامعة',
    schoolNameAr: 'جامعة عين شمس', schoolNameEn: 'Ain Shams University',
    universityMajorAr: 'تجارة', universityMajorEn: 'Commerce',
    servantId: 's5', servantNameAr: 'مريم فارس', servantNameEn: 'Mary Fares',
    churchNameAr: 'كنيسة مارمينا و البابا كيرلس بام زغيو', churchNameEn: 'St. Mina Church',
    transportationMethodAr: 'مترو', transportationMethodEn: 'Metro',
    hobbiesAr: 'الرسم', hobbiesEn: 'Drawing',
    servesInMinistry: false,
    familyCount: 5, parentalRelationshipAr: 'جيدة', comesWithFamily: false,
    takesRegularMedication: false,
    attendsFridayMass: false, lastChurchVisitDate: '2025-02-10',
    lastFollowupDate: '2025-02-15', lastHomeVisitDate: '2025-01-20',
    familyMembers: [],
    joinDate: '2022-09-01',
  },
  {
    id: 'p5', nameAr: 'يوسف كيرلس', nameEn: 'Youssef Cyril',
    gender: 'male', birthDate: '2019-06-30',
    phone: '01066666666',
    address: '12 شارع الكنيسة، المعادي', addressAr: '12 شارع الكنيسة، المعادي',
    neighborhood: 'Maadi', neighborhoodAr: 'المعادي',
    maritalStatus: 'single', job: 'Child', jobAr: 'طفل',
    education: 'Preschool', educationAr: 'حضانة',
    servantId: 's1', servantNameAr: 'الأب بيشوي', servantNameEn: 'Fr. Pishoy',
    churchNameAr: 'كنيسة مارمينا و البابا كيرلس بام زغيو', churchNameEn: 'St. Mina Church',
    transportationMethodAr: 'مع الوالدين', transportationMethodEn: 'With Parents',
    servesInMinistry: false,
    familyCount: 4, parentalRelationshipAr: 'ممتازة', comesWithFamily: true,
    takesRegularMedication: false,
    attendsFridayMass: true, lastChurchVisitDate: '2025-04-30',
    lastFollowupDate: '2025-04-20', lastHomeVisitDate: '2025-04-15',
    familyMembers: [
      { personId: 'p1', relation: 'father', relationAr: 'أب' },
      { personId: 'p2', relation: 'mother', relationAr: 'أم' },
    ],
    joinDate: '2019-07-20',
  },
  {
    id: 'p6', nameAr: 'شنودة فريد', nameEn: 'Shenouda Farid',
    gender: 'male', birthDate: '1975-12-01',
    phone: '01077777777',
    address: '15 شارع قصر العيني، وسط البلد', addressAr: '15 شارع قصر العيني، وسط البلد',
    neighborhood: 'Downtown', neighborhoodAr: 'وسط البلد',
    maritalStatus: 'married', job: 'Accountant', jobAr: 'محاسب',
    education: 'BSc Commerce', educationAr: 'بكالوريوس تجارة',
    servantId: 's3', servantNameAr: 'مينا سمير', servantNameEn: 'Mina Samir',
    churchNameAr: 'كنيسة الكاتدرائية المرقسية', churchNameEn: 'St. Mark Cathedral',
    transportationMethodAr: 'سيارة خاصة', transportationMethodEn: 'Private Car',
    hobbiesAr: 'القراءة الروحية', hobbiesEn: 'Spiritual Reading',
    confessionFatherNameAr: 'الأب بيشوي', confessionFatherNameEn: 'Fr. Pishoy',
    servesInMinistry: true, ministryNameAr: 'مجلس الكنيسة', ministryNameEn: 'Church Council',
    familyCount: 5, parentalRelationshipAr: 'متينة جداً', comesWithFamily: true,
    takesRegularMedication: true, medicationDetailsAr: 'علاج ضغط',
    lastConfessionDate: '2025-04-20',
    attendsFridayMass: true, lastChurchVisitDate: '2025-05-02',
    lastFollowupDate: '2025-05-01', lastHomeVisitDate: '2025-04-25',
    familyMembers: [],
    joinDate: '2005-01-01',
  },
  {
    id: 'p7', nameAr: 'إيريني سليم', nameEn: 'Irene Selim',
    gender: 'female', birthDate: '1998-04-18',
    phone: '01088888888',
    address: '7 شارع الهرم، الجيزة', addressAr: '7 شارع الهرم، الجيزة',
    neighborhood: 'Giza', neighborhoodAr: 'الجيزة',
    maritalStatus: 'single', job: 'Pharmacist', jobAr: 'صيدلانية',
    education: 'PharmD', educationAr: 'دكتوراه صيدلة',
    servantId: 's7', servantNameAr: 'نانسي كمال', servantNameEn: 'Nancy Kamal',
    churchNameAr: 'كنيسة مارمينا و البابا كيرلس بام زغيو', churchNameEn: 'St. Mina Church',
    transportationMethodAr: 'سيارة خاصة', transportationMethodEn: 'Private Car',
    hobbiesAr: 'الموسيقى', hobbiesEn: 'Music',
    confessionFatherNameAr: 'الأب بيشوي', confessionFatherNameEn: 'Fr. Pishoy',
    servesInMinistry: false,
    familyCount: 4, parentalRelationshipAr: 'جيدة', comesWithFamily: false,
    takesRegularMedication: false,
    lastConfessionDate: '2024-11-01',
    attendsFridayMass: false, lastChurchVisitDate: '2025-01-05',
    lastFollowupDate: '2025-01-10', lastHomeVisitDate: '2024-12-20',
    familyMembers: [],
    joinDate: '2020-03-01',
  },
  {
    id: 'p8', nameAr: 'مرقس توفيق', nameEn: 'Mark Tawfik',
    gender: 'male', birthDate: '1992-09-25',
    phone: '01099999999',
    address: '22 شارع الثورة، مدينة نصر', addressAr: '22 شارع الثورة، مدينة نصر',
    neighborhood: 'Nasr City', neighborhoodAr: 'مدينة نصر',
    maritalStatus: 'married', job: 'Software Engineer', jobAr: 'مهندس برمجيات',
    education: 'BSc Computer Science', educationAr: 'بكالوريوس علوم حاسب',
    servantId: 's4', servantNameAr: 'بيتر عزيز', servantNameEn: 'Peter Aziz',
    churchNameAr: 'كنيسة العذراء بمدينة نصر', churchNameEn: 'St. Mary Nasr City',
    transportationMethodAr: 'سيارة خاصة', transportationMethodEn: 'Private Car',
    hobbiesAr: 'البرمجة والشطرنج', hobbiesEn: 'Coding & Chess',
    confessionFatherNameAr: 'الأب رويس', confessionFatherNameEn: 'Fr. Reweis',
    servesInMinistry: true, ministryNameAr: 'خدمة التقنية', ministryNameEn: 'Tech Ministry',
    familyCount: 3, parentalRelationshipAr: 'متفاهمين جداً', comesWithFamily: true,
    takesRegularMedication: false,
    lastConfessionDate: '2025-04-15',
    attendsFridayMass: true, lastChurchVisitDate: '2025-04-28',
    lastFollowupDate: '2025-04-27', lastHomeVisitDate: '2025-04-10',
    familyMembers: [],
    joinDate: '2016-05-10',
  },
  {
    id: 'p9', nameAr: 'مرقس توفيق', nameEn: 'Mark Tawfik',
    gender: 'male', birthDate: '1992-09-25',
    phone: '01099999999',
    address: '22 شارع الثورة، مدينة نصر', addressAr: '22 شارع الثورة، مدينة نصر',
    neighborhood: 'Nasr City', neighborhoodAr: 'مدينة نصر',
    maritalStatus: 'married', job: 'Software Engineer', jobAr: 'مهندس برمجيات',
    education: 'BSc Computer Science', educationAr: 'بكالوريوس علوم حاسب',
    servantId: 's4', servantNameAr: 'بيتر عزيز', servantNameEn: 'Peter Aziz',
    churchNameAr: 'كنيسة العذراء بمدينة نصر', churchNameEn: 'St. Mary Nasr City',
    transportationMethodAr: 'سيارة خاصة', transportationMethodEn: 'Private Car',
    hobbiesAr: 'البرمجة والشطرنج', hobbiesEn: 'Coding & Chess',
    confessionFatherNameAr: 'الأب رويس', confessionFatherNameEn: 'Fr. Reweis',
    servesInMinistry: true, ministryNameAr: 'خدمة التقنية', ministryNameEn: 'Tech Ministry',
    familyCount: 3, parentalRelationshipAr: 'متفاهمين جداً', comesWithFamily: true,
    takesRegularMedication: false,
    lastConfessionDate: '2025-04-15',
    attendsFridayMass: true, lastChurchVisitDate: '2025-04-28',
    lastFollowupDate: '2025-04-27', lastHomeVisitDate: '2025-04-10',
    familyMembers: [],
    joinDate: '2016-05-10',
  },
  {
    id: 'p10', nameAr: 'مرقس توفيق', nameEn: 'Mark Tawfik',
    gender: 'male', birthDate: '1992-09-25',
    phone: '01099999999',
    address: '22 شارع الثورة، مدينة نصر', addressAr: '22 شارع الثورة، مدينة نصر',
    neighborhood: 'Nasr City', neighborhoodAr: 'مدينة نصر',
    maritalStatus: 'married', job: 'Software Engineer', jobAr: 'مهندس برمجيات',
    education: 'BSc Computer Science', educationAr: 'بكالوريوس علوم حاسب',
    servantId: 's4', servantNameAr: 'بيتر عزيز', servantNameEn: 'Peter Aziz',
    churchNameAr: 'كنيسة العذراء بمدينة نصر', churchNameEn: 'St. Mary Nasr City',
    transportationMethodAr: 'سيارة خاصة', transportationMethodEn: 'Private Car',
    hobbiesAr: 'البرمجة والشطرنج', hobbiesEn: 'Coding & Chess',
    confessionFatherNameAr: 'الأب رويس', confessionFatherNameEn: 'Fr. Reweis',
    servesInMinistry: true, ministryNameAr: 'خدمة التقنية', ministryNameEn: 'Tech Ministry',
    familyCount: 3, parentalRelationshipAr: 'متفاهمين جداً', comesWithFamily: true,
    takesRegularMedication: false,
    lastConfessionDate: '2025-04-15',
    attendsFridayMass: true, lastChurchVisitDate: '2025-04-28',
    lastFollowupDate: '2025-04-27', lastHomeVisitDate: '2025-04-10',
    familyMembers: [],
    joinDate: '2016-05-10',
  },
];

// ── Follow-up Notes ────────────────────────────────────────────────────────
export const mockFollowupNotes: FollowupNote[] = [
  { id: 'fn1', personId: 'p1', servantId: 's1', servantNameAr: 'الأب بيشوي', servantNameEn: 'Fr. Pishoy', type: 'visit', date: '2025-04-28T10:00:00Z', notes: 'Home visit, discussed spiritual matters', notesAr: 'زيارة منزلية، تناولنا أمور روحية', priority: 'normal' },
  { id: 'fn2', personId: 'p2', servantId: 's5', servantNameAr: 'مريم فارس', servantNameEn: 'Mary Fares', type: 'call', date: '2025-03-25T15:30:00Z', notes: 'Called to check in', notesAr: 'اتصال للاطمئنان', priority: 'high' },
  { id: 'fn3', personId: 'p3', servantId: 's2', servantNameAr: 'الأب رويس', servantNameEn: 'Fr. Reweis', type: 'sacrament', date: '2025-04-30T09:00:00Z', notes: 'Received communion', notesAr: 'تناول القربان المقدس', priority: 'normal' },
  { id: 'fn4', personId: 'p4', servantId: 's5', servantNameAr: 'مريم فارس', servantNameEn: 'Mary Fares', type: 'message', date: '2025-02-15T11:00:00Z', notes: 'Sent encouragement message', notesAr: 'أرسلت رسالة تشجيع', priority: 'normal' },
  { id: 'fn5', personId: 'p5', servantId: 's1', servantNameAr: 'الأب بيشوي', servantNameEn: 'Fr. Pishoy', type: 'visit', date: '2025-04-20T14:00:00Z', notes: 'Visit after divorce situation', notesAr: 'زيارة بعد وضع الطلاق', priority: 'high' },
  { id: 'fn6', personId: 'p6', servantId: 's3', servantNameAr: 'مِينا سمير', servantNameEn: 'Mina Samir', type: 'prayer', date: '2025-05-01T08:00:00Z', notes: 'Morning prayer together', notesAr: 'صلاة الصباح معاً', priority: 'normal' },
  { id: 'fn7', personId: 'p8', servantId: 's4', servantNameAr: 'بيتر عزيز', servantNameEn: 'Peter Aziz', type: 'visit', date: '2025-04-27T16:00:00Z', notes: 'Family visit', notesAr: 'زيارة العائلة', priority: 'normal' },
  { id: 'fn8', personId: 'p9', servantId: 's6', servantNameAr: 'فيليب نصر', servantNameEn: 'Philip Nasr', type: 'visit', date: '2025-05-02T11:30:00Z', notes: 'Checked on elderly member', notesAr: 'الاطمئنان على العضو المسن', priority: 'high' },
  { id: 'fn9', personId: 'p7', servantId: 's7', servantNameAr: 'نانسي كمال', servantNameEn: 'Nancy Kamal', type: 'call', date: '2025-01-10T13:00:00Z', notes: 'Follow-up call, no answer first time', notesAr: 'اتصال متابعة', priority: 'normal' },
  { id: 'fn10', personId: 'p10', servantId: 's8', servantNameAr: 'جورج حنا', servantNameEn: 'George Hanna', type: 'visit', date: '2025-04-24T17:00:00Z', notes: 'Youth fellowship visit', notesAr: 'زيارة شباب الكنيسة', priority: 'normal' },
  { id: 'fn11', personId: 's1', servantId: 'f1', servantNameAr: 'الأب مكسيموس', servantNameEn: 'Fr. Maximus', type: 'visit', date: '2025-05-10T10:00:00Z', notes: 'Monthly spiritual guidance', notesAr: 'إرشاد روحي شهري', priority: 'normal' },
  { id: 'fn12', personId: 's4', servantId: 's1', servantNameAr: 'الأب بيشوي', servantNameEn: 'Fr. Pishoy', type: 'call', date: '2025-05-08T15:00:00Z', notes: 'Followed up on youth ministry assignments', notesAr: 'متابعة تكليفات خدمة الشباب', priority: 'high' },
];

export const mockTaskAssignments: TaskAssignment[] = [
  // Follow-up assignments for Fr. Maximus (f1)
  { id: 't1', type: 'followup', personId: 'p1', servantId: 'f1', assignedBy: 'f1', assignedDate: '2025-05-10', dueDate: '2025-05-15', status: 'pending', notesAr: 'افتقاد روحي هام للاطمئنان على استقرار العائلة' },
  { id: 't2', type: 'followup', personId: 'p2', servantId: 'f1', assignedBy: 'f1', assignedDate: '2025-05-11', dueDate: '2025-05-18', status: 'pending', notesAr: 'متابعة الحالة الصحية بعد الوعكة الأخيرة' },
  { id: 't3', type: 'followup', personId: 'p3', servantId: 'f1', assignedBy: 'f1', assignedDate: '2025-05-08', dueDate: '2025-05-12', status: 'completed', notesAr: 'تمت الزيارة المنزلية بنجاح' },
  
  // Confession assignments for Fr. Maximus (f1)
  { id: 't4', type: 'confession', personId: 'p4', servantId: 'f1', assignedBy: 'f1', assignedDate: '2025-05-12', dueDate: '2025-05-20', status: 'pending', notesAr: 'تحديد موعد اعتراف شهري' },
  { id: 't5', type: 'confession', personId: 'p5', servantId: 'f1', assignedBy: 'f1', assignedDate: '2025-05-13', dueDate: '2025-05-22', status: 'pending', notesAr: 'جلسة اعتراف وإرشاد روحي' },
  { id: 't6', type: 'confession', personId: 'p6', servantId: 'f1', assignedBy: 'f1', assignedDate: '2025-05-14', dueDate: '2025-05-25', status: 'pending', notesAr: 'اعتراف لأول مرة منذ فترة طويلة' },
  
  // Other servant assignments (assigned by Priest)
  { id: 't7', type: 'followup', personId: 'p7', servantId: 's7', assignedBy: 'f1', assignedDate: '2025-05-10', dueDate: '2025-05-15', status: 'pending', notesAr: 'متابعة الغياب عن الخدمة' },
];

// ── Stats ─────────────────────────────────────────────────────────────────
export const mockStats: StatsData = {
  totalPeople: mockPeople.length,
  totalServants: mockServants.length,
  visitedThisMonth: mockPeople.filter(p => getVisitStatus(p) === 'visited').length,
  overdueVisits: mockPeople.filter(p => getVisitStatus(p) === 'overdue').length,
  notConfessing: mockPeople.filter(p => getConfessionStatus(p) === 'not_confessing').length,
  missedFridayMass: mockPeople.filter(p => !p.attendsFridayMass).length,
  totalFollowups: mockFollowupNotes.length,
  newThisMonth: 2,
};

export const mockChurchStats: ChurchStats = {
  totalFollowupsMonth: 45,
  urgentNotesCount: 12,
  normalNotesCount: 33,
  uncontacted30DaysCount: 8,
};

// ── Alerts ────────────────────────────────────────────────────────────────
export const mockAlerts: AlertItem[] = [
  { id: 'a1', personId: 'p2', personNameAr: 'مريم جرجس', personNameEn: 'Mary Girgis', servantId: 's5', servantNameAr: 'مريم فارس', servantNameEn: 'Mary Fares', type: 'overdue_visit', daysSince: 43, severity: 'high' },
  { id: 'a2', personId: 'p4', personNameAr: 'نيفين أشرف', personNameEn: 'Nevine Ashraf', servantId: 's5', servantNameAr: 'مريم فارس', servantNameEn: 'Mary Fares', type: 'no_confession', daysSince: 80, severity: 'high' },
  { id: 'a3', personId: 'p7', personNameAr: 'إيريني سليم', personNameEn: 'Irene Selim', servantId: 's7', servantNameAr: 'نانسي كمال', servantNameEn: 'Nancy Kamal', type: 'missed_mass', daysSince: 50, severity: 'medium' },
  { id: 'a4', personId: 'p4', personNameAr: 'نيفين أشرف', personNameEn: 'Nevine Ashraf', servantId: 's5', servantNameAr: 'مريم فارس', servantNameEn: 'Mary Fares', type: 'missed_mass', daysSince: 80, severity: 'high' },
];
// ── Current Servant Context ──────────────────────────────────────────────
export const CURRENT_SERVANT_ID = 's4'; // Peter Aziz
export const CURRENT_PRIEST_ID = 'f1'; // Fr. Maximus

export const getServantStats = (servantId: string) => {
  const servant = mockServants.find(s => s.id === servantId);
  if (!servant) return null;
  
  return {
    assignedCount: servant.assignedCount,
    completedCount: servant.visitedCount,
    remainingCount: servant.assignedCount - servant.visitedCount,
    completionRate: Math.round((servant.visitedCount / servant.assignedCount) * 100)
  };
};

export const getUpcomingBirthdays = (servantId: string, daysLimit = 14) => {
  const assignedPeople = mockPeople.filter(p => p.servantId === servantId);
  
  return assignedPeople.map(p => {
    const daysRemaining = getDaysUntilBirthday(p.birthDate);
    
    return {
      personId: p.id,
      nameAr: p.nameAr,
      nameEn: p.nameEn,
      avatarInitials: p.nameAr.split(' ').map(n => n[0]).join('').slice(0, 2),
      avatarColor: '#4A235A',
      birthday: '', 
      daysRemaining: daysRemaining
    };
  }).filter(b => b.daysRemaining <= daysLimit).sort((a, b) => a.daysRemaining - b.daysRemaining);
};

export const getFollowupStatusStats = (servantId: string) => {
  const notes = mockFollowupNotes.filter(n => n.servantId === servantId);
  const total = notes.length || 1;
  
  const visits = notes.filter(n => n.type === 'visit').length;
  const calls = notes.filter(n => n.type === 'call').length;
  const messages = notes.filter(n => n.type === 'message').length;
  
  return [
    { label: 'Visit', labelAr: 'زيارة', count: visits, percentage: Math.round((visits / total) * 100), color: '#2D7A4F' },
    { label: 'Call', labelAr: 'اتصال', count: calls, percentage: Math.round((calls / total) * 100), color: '#3B82F6' },
    { label: 'Message', labelAr: 'رسالة', count: messages, percentage: Math.round((messages / total) * 100), color: '#EAB308' },
  ];
};

export const getAgeDistribution = (servantId: string) => {
  const people = mockPeople.filter(p => p.servantId === servantId);
  const groups = {
    '0-12': 0, '13-18': 0, '19-30': 0, '31-45': 0, '46-60': 0, '60+': 0
  };
  
  people.forEach(p => {
    const age = calculateAge(p.birthDate);
    if (age <= 12) groups['0-12']++;
    else if (age <= 18) groups['13-18']++;
    else if (age <= 30) groups['19-30']++;
    else if (age <= 45) groups['31-45']++;
    else if (age <= 60) groups['46-60']++;
    else groups['60+']++;
  });
  
  return Object.entries(groups).map(([name, value]) => ({ name, value }));
};

export const getGenderDistribution = (servantId: string) => {
  const people = mockPeople.filter(p => p.servantId === servantId);
  const male = people.filter(p => p.gender === 'male').length;
  const female = people.filter(p => p.gender === 'female').length;
  
  return [
    { name: 'Male', nameAr: 'ذكر', value: male, color: '#4A235A' },
    { name: 'Female', nameAr: 'أنثى', value: female, color: '#8B1A1A' }
  ];
};

// ── Priest Helpers ────────────────────────────────────────────────────────
export const getChurchWideActivity = (limit = 15) => {
  return [...mockFollowupNotes].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, limit);
};

export const getServantsProgress = () => {
  return mockServants.map(s => {
    const assignedPeople = mockPeople.filter(p => p.servantId === s.id);
    const visitedCount = assignedPeople.filter(p => getVisitStatus(p) === 'visited').length;
    const pendingCount = assignedPeople.filter(p => getVisitStatus(p) === 'pending').length;
    const overdueCount = assignedPeople.filter(p => getVisitStatus(p) === 'overdue').length;

    return {
      id: s.id,
      nameAr: s.nameAr,
      nameEn: s.nameEn,
      assignedCount: assignedPeople.length,
      visitedCount,
      pendingCount,
      overdueCount,
      completionRate: assignedPeople.length > 0 ? Math.round((visitedCount / assignedPeople.length) * 100) : 0,
      lastActivity: s.lastActivityDate,
      birthDate: s.birthDate,
      avatarColor: s.avatarColor
    };
  });
};

export const getUncontactedPeople = (days = 30) => {
  const threshold = new Date();
  threshold.setDate(threshold.getDate() - days);
  
  return mockPeople.filter(p => {
    if (!p.lastFollowupDate) return true;
    return new Date(p.lastFollowupDate) < threshold;
  }).sort((a, b) => {
    if (!a.lastFollowupDate) return -1;
    if (!b.lastFollowupDate) return 1;
    return new Date(a.lastFollowupDate).getTime() - new Date(b.lastFollowupDate).getTime();
  });
};

export const getTaskAssignments = (type?: 'followup' | 'confession') => {
  if (type) {
    return mockTaskAssignments.filter(t => t.type === type);
  }
  return mockTaskAssignments;
};

export const getLatestHomeVisitDate = (personId: string) => {
  const personNotes = mockFollowupNotes.filter(n => n.personId === personId && n.type === 'visit');
  if (personNotes.length === 0) return null;
  
  // Sort by date descending
  const sorted = [...personNotes].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return sorted[0].date;
};

export const getLatestConfessionDate = (personId: string) => {
  const personNotes = mockFollowupNotes.filter(n => n.personId === personId && (n.type === 'confession' || n.type === 'sacrament'));
  if (personNotes.length === 0) return null;
  
  // Sort by date descending
  const sorted = [...personNotes].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return sorted[0].date;
};

