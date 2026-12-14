"use client";

import { useLang } from "@/app/providers";

export default function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <div className="lang-toggle" role="tablist" aria-label="Language">
      <button
        role="tab"
        aria-selected={lang === "en"}
        className={lang === "en" ? "active" : ""}
        onClick={() => setLang("en")}
      >
        English
      </button>
      <button
        role="tab"
        aria-selected={lang === "ja"}
        className={lang === "ja" ? "active" : ""}
        onClick={() => setLang("ja")}
      >
        日本語
      </button>
    </div>
  );
}