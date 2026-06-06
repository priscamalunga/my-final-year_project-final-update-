/**
 * Leave Validation Service
 * Validates leave requests and enforces business rules
 */

export interface LeaveValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Max leave days allowed
 */
export const MAX_LEAVE_DAYS = 30;

/**
 * Validate leave request
 */
export const validateLeaveRequest = (
  startDate: string,
  endDate: string,
  days: number,
  leaveType: string
): LeaveValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Validate dates
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (start > end) {
    errors.push("Start date must be before end date");
  }

  if (start < new Date()) {
    errors.push("Cannot request leave in the past");
  }

  // Validate days
  if (days <= 0) {
    errors.push("Leave days must be greater than 0");
  }

  // Check max leave days: Maternity leave is exempt
  if (leaveType !== "Maternity" && days > MAX_LEAVE_DAYS) {
    errors.push(`Leave days cannot exceed ${MAX_LEAVE_DAYS} days. You requested ${days} days.`);
  }

  // Warning for long leaves
  if (days > 20 && leaveType !== "Maternity") {
    warnings.push(`This is a long leave request (${days} days). Please ensure proper coverage.`);
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
};

/**
 * Calculate days between two dates
 */
export const calculateDays = (startDate: string, endDate: string): number => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end dates
  return diffDays;
};
