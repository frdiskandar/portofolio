import { useEffect, useState } from "react";
import { LanguageContext } from "./language";

const STORAGE_KEY = "portfolio-lang";
const SUPPORTED_LANGS = new Set(["id", "en"]);

function getBrowserDefaultLang() {
  if (typeof navigator === "undefined") return "id";
  const browserLang = (
    navigator.languages?.[0] ||
    navigator.language ||
    ""
  ).toLowerCase();
  return browserLang.startsWith("en") ? "en" : "id";
}

function getInitialLang() {
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.has(saved)) return saved;
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }
  return getBrowserDefaultLang();
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (nextLang) => {
    if (!SUPPORTED_LANGS.has(nextLang)) return;
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleLang = () => {
    setLang(lang === "id" ? "en" : "id");
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
