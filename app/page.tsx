"use client";

import { useState } from "react";
import InputForm from "./components/InputForm";
import ResultsCard from "./components/ResultsCard";
import Explanation from "./components/Explanation";
import LangToggle from "./components/LangToggle";
import { calculateInsurance, type CalcInput, type CalcResult } from "../lib/calc";

export default function Home() {
  const [result, setResult] = useState<CalcResult | null>(null);
  const [lang, setLang] = useState<"en" | "ar">("en");

  const isAr = lang === "ar";

  const handleCalculate = (input: CalcInput) => {
    const res = calculateInsurance(input);
    setResult(res);
  };

  return (
    <div className="app-wrapper" dir={isAr ? "rtl" : "ltr"}>

      {/* ── Navbar ──────────────────────────────── */}
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="container navbar-inner">

          {/* Logo */}
          <a href="/" className="navbar-logo" aria-label="Ta2menak home">
            <div className="navbar-logo-icon">T²</div>
            <span className="navbar-logo-text">
              Ta2<span>menak</span>
            </span>
          </a>

          {/* Tagline – hidden on mobile */}
          <span
            style={{
              fontSize: "0.75rem",
              color: "var(--text-subtle)",
              letterSpacing: "0.04em",
              display: "none",
            }}
            className="navbar-tagline"
          >
            {isAr ? "احسب مستحقاتك التأمينية" : "Social Insurance Calculator · Egypt 2026"}
          </span>

          {/* Actions */}
          <div className="navbar-actions">
            <LangToggle lang={lang} setLang={setLang} />
            <a
              id="nav-cta"
              href="#calculator"
              className="btn btn-primary"
              style={{ fontSize: "0.8rem", padding: "0.5rem 1.1rem" }}
            >
              <span>{isAr ? "احسب الآن" : "Calculate Now"}</span>
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────── */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero-label">
            {isAr ? "مصر · 2026" : "Egypt · 2026"}
          </div>

          <h1 id="hero-title" className="hero-title font-display">
            {isAr ? (
              <>
                <span className="outlined">احسب</span>{" "}
                <br />
                مستحقاتك التأمينية
              </>
            ) : (
              <>
                <span className="outlined">Calculate</span>
                <br />
                your insurance
              </>
            )}
          </h1>

          <p className="hero-sub">
            {isAr
              ? "حسبة سريعة ودقيقة لاشتراكات التأمين الاجتماعي للموظف وفقاً لقواعد 2026 الجديدة"
              : "Quick and accurate calculation of employee social insurance contributions under Egypt's new 2026 rules"}
          </p>
        </div>
      </section>

      {/* ── Calculator ──────────────────────────── */}
      <main id="calculator" className="container" style={{ paddingTop: 0, paddingBottom: "3rem" }}>

        {/* Two-column panel */}
        <div className="calc-layout">

          {/* Left: Input Form */}
          <div className="calc-col">
            <div className="calc-col-title">
              {isAr ? "بيانات الموظف" : "Employee Details"}
            </div>
            <InputForm
              onCalculate={handleCalculate}
              defaultValues={{ monthlySalary: 12000 }}
              lang={lang}
            />
          </div>

          {/* Right: Results */}
          <div className="calc-col">
            <div className="calc-col-title">
              {isAr ? "نتائج التأمين" : "Insurance Results"}
            </div>
            <ResultsCard result={result} lang={lang} />
          </div>
        </div>

        {/* Explanation accordion — only shown once calculated */}
        {result && <Explanation lines={result.explanation} lang={lang} />}

        {/* Info strip */}
        {!result && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.85rem",
              padding: "1.1rem 1.5rem",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              background: "var(--surface)",
            }}
          >
            <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>ℹ️</span>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.65, margin: 0 }}>
              {isAr
                ? "ادخل بيانات راتبك واضغط على «احسب الآن» لمعرفة مساهمتك التأمينية الشهرية والاستقطاع الرجعي لأشهر يناير–مارس 2026."
                : "Enter your salary details and press \"Calculate\" to see your monthly contribution and retroactive deduction for January–March 2026."}
            </p>
          </div>
        )}
      </main>

      {/* ── Footer ──────────────────────────────── */}
      <footer className="footer" role="contentinfo">
        <div className="container footer-inner">
          <p className="footer-copy">
            © 2026{" "}
            <a href="/">Ta2menak</a>
            {" "}—{" "}
            {isAr ? "جميع الحقوق محفوظة" : "All rights reserved"}
          </p>
          <div className="footer-pills">
            <span className="footer-pill">
              {isAr ? "قانون التأمين الاجتماعي 148 لسنة 2019" : "Social Insurance Law 148 / 2019"}
            </span>
            <span className="footer-pill">
              {isAr ? "تعديلات 2026" : "2026 Amendments"}
            </span>
            <span className="footer-pill">
              {isAr ? "مصر" : "Egypt 🇪🇬"}
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
