"use client";

import { useCallback } from "react";

type Props = {
  lang: "en" | "ar";
  setLang: (l: "en" | "ar") => void;
};

export default function LangToggle({ lang, setLang }: Props) {
  const toggle = useCallback(() => setLang(lang === "en" ? "ar" : "en"), [lang, setLang]);
  return (
    <button
      id="lang-toggle"
      onClick={toggle}
      className="lang-badge"
      aria-label="Toggle language"
    >
      <span>{lang === "ar" ? "🌐" : "🌐"}</span>
      <span>{lang === "ar" ? "English" : "العربية"}</span>
    </button>
  );
}
