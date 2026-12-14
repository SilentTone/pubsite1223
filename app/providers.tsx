"use client";

import { createContext, useContext, useState } from "react";
import { Lang, t } from "@/lib/i18n";

const LangCtx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
}>({ lang: "en", setLang: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>
  );
}

export const useLang = () => {
  const { lang, setLang } = useContext(LangCtx);
  return { lang, setLang, tr: t(lang) };
};