export type PersonaRole = 'employee' | 'manager' | 'hr' | 'auditor';
export type Capability =
  | 'overview'
  | 'people'
  | 'leave'
  | 'onboarding'
  | 'analytics'
  | 'audit'
  | 'coexistence';

export type Tenant = {
  id: string;
  name: string;
  shortName: string;
  workforce: string;
  accent: string;
};

export type Persona = {
  id: string;
  name: string;
  title: string;
  role: PersonaRole;
  initials: string;
};

export type Employee = {
  id: string;
  employeeNumber: string;
  name: string;
  initials: string;
  role: string;
  department: string;
  location: string;
  manager: string;
  status: 'Active' | 'On leave' | 'Onboarding';
  tenure: string;
  email: string;
  phone: string;
  startDate: string;
  accent: string;
};

export type LeaveRequest = {
  id: string;
  employee: string;
  initials: string;
  type: string;
  dates: string;
  days: number;
  status: 'Pending' | 'Approved' | 'Rejected';
};

export type OnboardingTask = {
  id: string;
  title: string;
  owner: string;
  due: string;
  completed: boolean;
};

export const tenants: Tenant[] = [
  {
    id: 'mahlathi',
    name: 'Mahlathi Financial Demo',
    shortName: 'Mahlathi',
    workforce: '60,000 synthetic employees',
    accent: '#009A9A',
  },
  {
    id: 'ubuntu-retail',
    name: 'Ubuntu Retail Group Demo',
    shortName: 'Ubuntu Retail',
    workforce: '8,450 synthetic employees',
    accent: '#F28C28',
  },
];

export const personas: Persona[] = [
  { id: 'lerato', name: 'Lerato Molefe', title: 'Employee', role: 'employee', initials: 'LM' },
  { id: 'thabo', name: 'Thabo Ndlovu', title: 'People Manager', role: 'manager', initials: 'TN' },
  { id: 'naledi', name: 'Naledi Dube', title: 'HR Administrator', role: 'hr', initials: 'ND' },
  { id: 'ayanda', name: 'Ayanda Mokoena', title: 'Internal Auditor', role: 'auditor', initials: 'AM' },
];

export const employees: Employee[] = [
  {
    id: 'EMP-10482', employeeNumber: 'SYN-10482', name: 'Lerato Molefe', initials: 'LM',
    role: 'Senior Relationship Manager', department: 'Business Banking', location: 'Johannesburg',
    manager: 'Thabo Ndlovu', status: 'Active', tenure: '4 years, 8 months',
    email: 'lerato.molefe@example.invalid', phone: '+27 00 000 1048', startDate: '14 Jun 2021', accent: '#009A9A',
  },
  {
    id: 'EMP-20814', employeeNumber: 'SYN-20814', name: 'Kagiso Khumalo', initials: 'KK',
    role: 'Data Operations Analyst', department: 'Digital Operations', location: 'Johannesburg',
    manager: 'Thabo Ndlovu', status: 'Onboarding', tenure: '12 days',
    email: 'kagiso.khumalo@example.invalid', phone: '+27 00 000 2081', startDate: '03 Feb 2026', accent: '#F28C28',
  },
  {
    id: 'EMP-31907', employeeNumber: 'SYN-31907', name: 'Priya Naidoo', initials: 'PN',
    role: 'Risk Control Specialist', department: 'Risk & Compliance', location: 'Durban',
    manager: 'Zinhle Maseko', status: 'Active', tenure: '6 years, 2 months',
    email: 'priya.naidoo@example.invalid', phone: '+27 00 000 3190', startDate: '08 Dec 2019', accent: '#6E5CC5',
  },
  {
    id: 'EMP-42136', employeeNumber: 'SYN-42136', name: 'Sipho Maseko', initials: 'SM',
    role: 'Service Centre Lead', department: 'Client Service', location: 'Cape Town',
    manager: 'Thabo Ndlovu', status: 'On leave', tenure: '8 years, 5 months',
    email: 'sipho.maseko@example.invalid', phone: '+27 00 000 4213', startDate: '21 Sep 2017', accent: '#2376B8',
  },
  {
    id: 'EMP-53662', employeeNumber: 'SYN-53662', name: 'Amogelang Seabi', initials: 'AS',
    role: 'HR Operations Partner', department: 'People & Culture', location: 'Pretoria',
    manager: 'Naledi Dube', status: 'Active', tenure: '2 years, 9 months',
    email: 'amogelang.seabi@example.invalid', phone: '+27 00 000 5366', startDate: '06 May 2023', accent: '#C85C7B',
  },
  {
    id: 'EMP-60419', employeeNumber: 'SYN-60419', name: 'Musa Dlamini', initials: 'MD',
    role: 'Cloud Platform Engineer', department: 'Technology', location: 'Johannesburg',
    manager: 'Thabo Ndlovu', status: 'Active', tenure: '3 years, 1 month',
    email: 'musa.dlamini@example.invalid', phone: '+27 00 000 6041', startDate: '16 Jan 2023', accent: '#378B69',
  },
];

export const initialLeaveRequests: LeaveRequest[] = [
  { id: 'LR-24018', employee: 'Lerato Molefe', initials: 'LM', type: 'Annual leave', dates: '18–22 Mar 2026', days: 5, status: 'Pending' },
  { id: 'LR-24017', employee: 'Sipho Maseko', initials: 'SM', type: 'Family responsibility', dates: '12–13 Mar 2026', days: 2, status: 'Approved' },
  { id: 'LR-24012', employee: 'Priya Naidoo', initials: 'PN', type: 'Annual leave', dates: '02–06 Mar 2026', days: 5, status: 'Approved' },
];

export const initialOnboardingTasks: OnboardingTask[] = [
  { id: 'OB-1', title: 'Complete people profile and emergency contact', owner: 'Kagiso Khumalo', due: 'Today', completed: true },
  { id: 'OB-2', title: 'Manager welcome and 30-day priorities', owner: 'Thabo Ndlovu', due: 'Today', completed: false },
  { id: 'OB-3', title: 'Accept information security policy', owner: 'Kagiso Khumalo', due: 'Tomorrow', completed: true },
  { id: 'OB-4', title: 'Complete role-based access review', owner: 'Digital Operations', due: '18 Feb', completed: false },
  { id: 'OB-5', title: 'Schedule first development check-in', owner: 'Thabo Ndlovu', due: '27 Feb', completed: false },
];

export const auditEvents = [
  { time: '14:32', actor: 'Naledi Dube', action: 'Employee profile updated', record: 'EMP-10482', outcome: 'Success' },
  { time: '13:48', actor: 'Thabo Ndlovu', action: 'Leave request approved', record: 'LR-24017', outcome: 'Success' },
  { time: '12:06', actor: 'Ayanda Mokoena', action: 'Audit record viewed', record: 'AE-88210', outcome: 'Success' },
  { time: '10:41', actor: 'Lerato Molefe', action: 'Leave request submitted', record: 'LR-24018', outcome: 'Success' },
  { time: '09:22', actor: 'System demo', action: 'Cross-tenant request denied', record: 'EMP-OTHER', outcome: 'Denied' },
  { time: '08:55', actor: 'Naledi Dube', action: 'Onboarding plan created', record: 'OBP-9017', outcome: 'Success' },
] as const;

export const analyticsDepartments = [
  { label: 'Client Service', value: 13420, percent: 88, color: '#009A9A' },
  { label: 'Business Banking', value: 11860, percent: 78, color: '#16B7AD' },
  { label: 'Technology', value: 9210, percent: 61, color: '#F28C28' },
  { label: 'Digital Operations', value: 7680, percent: 51, color: '#FFAD5A' },
  { label: 'Risk & Compliance', value: 6240, percent: 41, color: '#0A2F35' },
] as const;

export const coexistenceStages = [
  { id: 'discover', number: '01', title: 'Discover & map', detail: 'Catalogue synthetic source objects and agree target ownership.', state: 'Complete' },
  { id: 'coexist', number: '02', title: 'Controlled coexistence', detail: 'Run read-only reconciliation while Workday remains system of record.', state: 'Active' },
  { id: 'validate', number: '03', title: 'Validate & gate', detail: 'Review exceptions, evidence and rollback readiness.', state: 'Planned' },
  { id: 'transition', number: '04', title: 'Future transition', detail: 'Separately governed production programme, outside this demo.', state: 'Future scope' },
] as const;
