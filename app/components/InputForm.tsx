"use client";

import { useState } from "react";
import type { CalcInput } from "../../lib/calc";

type Props = {
  onCalculate: (input: CalcInput) => void;
  defaultValues?: Partial<CalcInput>;
  lang?: "en" | "ar";
};

export default function InputForm({ onCalculate, defaultValues = {}, lang = "en" }: Props) {
  const [monthlySalary, setMonthlySalary] = useState<number>(defaultValues.monthlySalary ?? 12000);
  const [hasVariableIncome, setHasVariableIncome] = useState<boolean>(defaultValues.hasVariableIncome ?? false);
  const [prevYearAvgInsurance, setPrevYearAvgInsurance] = useState<number | null>(defaultValues.prevYearAvgInsurance ?? null);

  const isAr = lang === "ar";

  const handleReset = () => {
    setMonthlySalary(12000);
    setHasVariableIncome(false);
    setPrevYearAvgInsurance(null);
  };

  return (
    <form
      id="insurance-form"
      onSubmit={(e) => {
        e.preventDefault();
        onCalculate({ monthlySalary, hasVariableIncome, prevYearAvgInsurance });
      }}
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Monthly Salary */}
      <div className="field">
        <label htmlFor="monthly-salary" className="field-label">
          {isAr ? "الراتب الشهري" : "Monthly Salary"}
          <span style={{ color: "var(--text-subtle)", fontWeight: 400, marginInlineStart: "0.35rem", textTransform: "none", letterSpacing: 0 }}>(EGP)</span>
        </label>
        <input
          id="monthly-salary"
          type="number"
          min={0}
          step={100}
          value={monthlySalary}
          onChange={(e) => setMonthlySalary(Number(e.target.value))}
          className="field-input"
          placeholder={isAr ? "مثال: ١٢٬٠٠٠" : "e.g. 12,000"}
        />
      </div>

      {/* Variable Income Toggle */}
      <div className="field">
        <label className="checkbox-row" htmlFor="var-income">
          <input
            id="var-income"
            type="checkbox"
            className="checkbox-input"
            checked={hasVariableIncome}
            onChange={(e) => setHasVariableIncome(e.target.checked)}
          />
          <div>
            <div className="checkbox-label">
              {isAr ? "دخل متغير" : "Variable income"}
            </div>
            <div className="checkbox-sub">
              {isAr ? "عمولات، مكافآت، أو أي دخل متغير" : "Commissions, bonuses, or irregular income"}
            </div>
          </div>
        </label>
      </div>

      {/* Conditional: Previous Year Avg */}
      {hasVariableIncome && (
        <div className="variable-block">
          <label htmlFor="prev-avg" className="field-label">
            {isAr ? "متوسط التأمين للسنة السابقة" : "Previous year's avg. insurance salary"}
          </label>
          <input
            id="prev-avg"
            type="number"
            min={0}
            step={100}
            value={prevYearAvgInsurance ?? ""}
            onChange={(e) => setPrevYearAvgInsurance(e.target.value ? Number(e.target.value) : null)}
            className="field-input"
            placeholder={isAr ? "مثال: ١٤٬٠٠٠" : "e.g. 14,000"}
          />
        </div>
      )}

      {/* Actions */}
      <div className="form-actions">
        <button id="calc-btn" className="btn btn-primary" type="submit">
          <span>{isAr ? "احسب الآن" : "Calculate"}</span>
        </button>
        <button
          id="reset-btn"
          type="button"
          className="btn btn-ghost"
          onClick={handleReset}
          style={{ flex: "0 0 auto", padding: "0.85rem 1.25rem" }}
        >
          <span>{isAr ? "إعادة" : "Reset"}</span>
        </button>
      </div>
    </form>
  );
}
