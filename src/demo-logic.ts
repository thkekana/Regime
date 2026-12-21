import type { Capability, Employee, PersonaRole } from './data';

const permissions: Readonly<Record<PersonaRole, readonly Capability[]>> = {
  employee: ['overview', 'people', 'leave', 'onboarding', 'coexistence'],
  manager: ['overview', 'people', 'leave', 'onboarding', 'analytics', 'coexistence'],
  hr: ['overview', 'people', 'leave', 'onboarding', 'analytics', 'audit', 'coexistence'],
  auditor: ['overview', 'people', 'analytics', 'audit', 'coexistence'],
};

export function capabilitiesForRole(role: PersonaRole): readonly Capability[] {
  return permissions[role];
}

export function filterEmployees(
  records: readonly Employee[],
  query: string,
  department: string,
): Employee[] {
  const normalized = query.trim().toLocaleLowerCase();
  return records.filter((employee) => {
    const matchesDepartment = department === 'All departments' || employee.department === department;
    const searchable = [
      employee.name,
      employee.employeeNumber,
      employee.role,
      employee.department,
      employee.location,
    ].join(' ').toLocaleLowerCase();
    return matchesDepartment && (normalized.length === 0 || searchable.includes(normalized));
  });
}

export function onboardingProgress(completed: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((completed / total) * 100);
}
