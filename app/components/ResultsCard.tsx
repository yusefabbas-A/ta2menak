"use client";

import React from "react";
import type { CalcResult } from "../../lib/calc";

type Props = {
  result: CalcResult | null;
  lang?: "en" | "ar";
};

function fmt(n: number, lang = "en") {
  return new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-EG", {
    maximumFractionDigits: 2,
  }).format(n);
}

export default function ResultsCard({ result, lang = "en" }: Props) {
  const isAr = lang === "ar";

  if (!result) {
    return (
      <div className="results-empty">
        <div className="results-empty-icon">📊</div>
        <p>{isAr ? "النتائج ستظهر هنا" : "Results will appear here"}</p>
        <p style={{ fontSize: "0.78rem", color: "var(--text-subtle)" }}>
          {isAr ? "أدخل راتبك واضغط احسب" : "Enter your salary and hit Calculate"}
        </p>
      </div>
    );
  }

  const diffPositive = result.difference > 0;
  const diffColor = diffPositive ? "amber" : "green";

  return (
    <div>
      <div className="result-title">
        {isAr ? "نتائج الحساب" : "Calculation Results"}
      </div>

      {/* Insurance Salary */}
      <div className="stat-row accent-blue">
        <span className="stat-label">
          {isAr ? "راتب التأمين المستخدم" : "Insurance Salary Used"}
        </span>
        <span className="stat-value blue">{fmt(result.insuranceSalaryUsed, lang)} EGP</span>
      </div>

      {/* Employee Contribution */}
      <div className="stat-row accent-blue">
        <span className="stat-label">
          {isAr ? "مساهمة الموظف (11%)" : "Employee Contribution (11%)"}
        </span>
        <span className="stat-value blue">{fmt(result.employeeContribution, lang)} EGP</span>
      </div>

      {/* Difference */}
      <div className={`stat-row accent-${diffColor}`}>
        <span className="stat-label">
          {isAr ? "الفرق مقارنة بـ 2025" : "Difference vs 2025"}
        </span>
        <span className={`stat-value ${diffColor}`}>
          {(diffPositive ? "+" : "") + fmt(result.difference, lang)} EGP
        </span>
        <span className="stat-note">
          {isAr ? "الزيادة في المساهمة" : "Change in contribution amount"}
        </span>
      </div>

      {/* Retroactive */}
      <div className="stat-row accent-red">
        <span className="stat-label">
          {isAr ? "الاستقطاع الرجعي (يناير–مارس)" : "Retroactive Deduction (Jan–Mar)"}
        </span>
        <span className="stat-value red">{fmt(result.retroactiveDeduction, lang)} EGP</span>
        <span className="stat-note">
          {isAr ? "يُخصم من الراتب دفعةً واحدة" : "Deducted in a single installment"}
        </span>
      </div>
    </div>
  );
}
