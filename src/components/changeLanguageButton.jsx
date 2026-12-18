"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

const emptySubscribe = () => () => {};

export default function ChangeLanguageButton() {
  const { i18n } = useTranslation();
  const timerRef = useRef(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      document.documentElement.classList.remove("lang-switching");
    };
  }, []);

  const rawLang = i18n.resolvedLanguage || i18n.language || "en";
  const currentLang = rawLang.startsWith("vi") ? "vi" : "en";

  const toggleLanguage = () => {
    const nextLang = currentLang === "en" ? "vi" : "en";
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      i18n.changeLanguage(nextLang);
      return;
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    const root = document.documentElement;
    root.classList.add("lang-switching");

    timerRef.current = setTimeout(() => {
      i18n.changeLanguage(nextLang);
      requestAnimationFrame(() => {
        root.classList.remove("lang-switching");
      });
    }, 120);
  };

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className="btn-glass min-w-[68px] h-11 invisible pointer-events-none"
      />
    );
  }

  return (
    <button
      onClick={toggleLanguage}
      aria-label="Toggle Language"
      className="btn-glass min-w-[68px] h-11"
    >
      <Globe className="h-5 w-5 shrink-0 transition-transform duration-300 hover:rotate-45" />
      <span className="w-5 text-center tabular-nums">
        {currentLang.toUpperCase()}
      </span>
    </button>
  );
}
