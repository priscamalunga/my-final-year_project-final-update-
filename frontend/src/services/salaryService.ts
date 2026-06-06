/**
 * Salary Model and Service
 * Handles employee salary recording and management
 */

export interface Salary {
  id: string;
  employeeId: string;
  employeeName: string;
  basicSalary: number;
  deductions: number;
  bonus: number;
  netSalary: number;
  month: string; // Format: YYYY-MM
  recordedDate: string;
  status: 'pending' | 'approved' | 'paid';
}

/**
 * Mock salary data
 */
export const mockSalaries: Salary[] = [
  {
    id: "sal-1",
    employeeId: "1",
    employeeName: "Marie Claire",
    basicSalary: 1500000,
    deductions: 150000,
    bonus: 100000,
    netSalary: 1450000,
    month: "2026-03",
    recordedDate: "2026-03-30",
    status: "paid",
  },
  {
    id: "sal-2",
    employeeId: "2",
    employeeName: "Patrick Ntwari",
    basicSalary: 1800000,
    deductions: 180000,
    bonus: 150000,
    netSalary: 1770000,
    month: "2026-03",
    recordedDate: "2026-03-30",
    status: "paid",
  },
];

/**
 * Calculate net salary
 */
export const calculateNetSalary = (basicSalary: number, deductions: number, bonus: number = 0): number => {
  return basicSalary - deductions + bonus;
};

/**
 * Record salary for an employee
 */
export const recordSalary = (
  employeeId: string,
  employeeName: string,
  basicSalary: number,
  deductions: number,
  bonus: number = 0,
  month: string
): Salary => {
  return {
    id: `sal-${Date.now()}`,
    employeeId,
    employeeName,
    basicSalary,
    deductions,
    bonus,
    netSalary: calculateNetSalary(basicSalary, deductions, bonus),
    month,
    recordedDate: new Date().toISOString().split('T')[0],
    status: 'pending',
  };
};
