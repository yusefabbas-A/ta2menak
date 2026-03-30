export const MAX_2025 = 14500;
export const MAX_2026 = 16700;
export const EMPLOYEE_RATE = 0.11; // 11%

export type CalcInput = {
  monthlySalary: number;
  hasVariableIncome?: boolean;
  // Optional: previous year's average insurance salary (monthly)
  prevYearAvgInsurance?: number | null;
};

export type CalcResult = {
  insuranceSalaryUsed: number;
  employeeContribution: number; // 2026 contribution used for display
  contribution2025: number;
  contribution2026: number;
  difference: number; // 2026 - 2025
  retroactiveDeduction: number; // Jan-Mar difference
  explanation: string[];
};

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

export function calculateInsurance(input: CalcInput): CalcResult {
  const { monthlySalary, hasVariableIncome = false, prevYearAvgInsurance = null } = input;

  // Determine the insurance salary base (before applying year caps)
  let insuranceBase = monthlySalary;

  if (hasVariableIncome && typeof prevYearAvgInsurance === "number") {
    // Per rules: use the greater of current salary or previous year's average insurance salary
    insuranceBase = Math.max(monthlySalary, prevYearAvgInsurance);
  }

  // Apply 2026 cap for the insurance salary used in final calculation
  const insuranceSalaryUsed = Math.min(insuranceBase, MAX_2026);

  // Employee contributions (11%) for each year's caps
  const contribution2026 = round2(Math.min(insuranceBase, MAX_2026) * EMPLOYEE_RATE);
  const contribution2025 = round2(Math.min(insuranceBase, MAX_2025) * EMPLOYEE_RATE);

  const difference = round2(contribution2026 - contribution2025);
  // Retroactive for Jan-Mar (3 months). If negative, show 0 (no retro deduction owed).
  const retroactiveDeduction = round2(Math.max(0, difference) * 3);

  const employeeContribution = contribution2026;

  const explanation: string[] = [];
  explanation.push(`Input monthly salary: ${monthlySalary}`);
  if (hasVariableIncome) {
    explanation.push(`Variable income: enabled`);
    if (prevYearAvgInsurance !== null) {
      explanation.push(`Previous year's average insurance salary: ${prevYearAvgInsurance}`);
      explanation.push(`Using greater of current salary (${monthlySalary}) and previous average (${prevYearAvgInsurance}) => base ${insuranceBase}`);
    } else {
      explanation.push(`Previous year's average not provided — using current salary as base: ${insuranceBase}`);
    }
  } else {
    explanation.push(`Variable income: not used — base = current salary ${insuranceBase}`);
  }

  explanation.push(`2026 max insurable salary: ${MAX_2026}`);
  explanation.push(`2025 max insurable salary: ${MAX_2025}`);
  if (insuranceBase > MAX_2026) {
    explanation.push(`Insurance base exceeds 2026 cap — capped to ${MAX_2026}`);
  } else {
    explanation.push(`Insurance base within cap — using ${insuranceSalaryUsed}`);
  }

  explanation.push(`Employee contribution rate: 11%`);
  explanation.push(`Contribution 2026 (used): ${contribution2026}`);
  explanation.push(`Contribution 2025 (for comparison): ${contribution2025}`);
  explanation.push(`Difference (2026 - 2025): ${difference}`);
  explanation.push(`Retroactive deduction (Jan–Mar): ${retroactiveDeduction}`);

  return {
    insuranceSalaryUsed: round2(insuranceSalaryUsed),
    employeeContribution: round2(employeeContribution),
    contribution2025,
    contribution2026,
    difference,
    retroactiveDeduction,
    explanation,
  };
}
