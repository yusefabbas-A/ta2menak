"use client";

export default function Explanation({ lines, lang = "en" }: { lines: string[]; lang?: "en" | "ar" }) {
  const isAr = lang === "ar";

  return (
    <div className="explanation-section" dir={isAr ? "rtl" : "ltr"}>
      <div className="explanation-header">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect width="16" height="16" rx="3" fill="var(--accent-dim)" />
          <path d="M8 4v4M8 10v1.5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="explanation-header-title">
          {isAr ? "خطوات الحساب التفصيلية" : "Calculation Breakdown"}
        </span>
      </div>
      <ol className="explanation-steps">
        {lines.map((line, i) => (
          <li key={i} className="step-item" style={{ animationDelay: `${i * 0.05}s` }}>
            <span className="step-num">{i + 1}</span>
            <span className="step-text">{line}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
