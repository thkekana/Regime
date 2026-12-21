import { describe, expect, it } from 'vitest';
import { employees } from './data';
import { capabilitiesForRole, filterEmployees, onboardingProgress } from './demo-logic';

describe('demo navigation', () => {
  it('limits audit navigation to authorised demonstration personas', () => {
    expect(capabilitiesForRole('employee')).not.toContain('audit');
    expect(capabilitiesForRole('auditor')).toContain('audit');
  });
});

describe('synthetic employee filtering', () => {
  it('matches synthetic employees by text and department together', () => {
    const result = filterEmployees(employees, 'musa', 'Technology');
    expect(result.map((employee) => employee.id)).toEqual(['EMP-60419']);
  });

  it('returns no records when the department conflicts with the search', () => {
    expect(filterEmployees(employees, 'musa', 'Risk & Compliance')).toEqual([]);
  });
});

describe('onboarding progress', () => {
  it('returns a rounded percentage and handles an empty plan', () => {
    expect(onboardingProgress(2, 5)).toBe(40);
    expect(onboardingProgress(0, 0)).toBe(0);
  });
});
