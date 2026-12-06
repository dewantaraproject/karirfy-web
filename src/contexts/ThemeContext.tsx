import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { QuizFontSize, ThemeMode } from "../types";
import { KIPRAH_STORAGE_KEYS } from "../lib/sessionCleanup";
import {
  loadModuleProgress,
  MODULE_PROGRESS_EVENT,
  setModuleReaderFontSize,
  type ModuleProgressState,
} from "../lib/moduleProgressService";

const TEXT_SCALE_ORDER: QuizFontSize[] = ["sm", "md", "lg"];

function normalizeTextScale(raw?: string | null): QuizFontSize | null {
  return raw === "sm" || raw === "md" || raw === "lg" ? raw : null;
}

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
  isPrivacyMode: boolean;
  togglePrivacyMode: () => void;
  textScale: QuizFontSize;
  setTextScale: (next: QuizFontSize) => void;
  cycleTextScale: () => void;
  hasProvider?: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
  isPrivacyMode: false,
  togglePrivacyMode: () => {},
  textScale: "md",
  setTextScale: () => {},
  cycleTextScale: () => {},
  hasProvider: false,
});

const PRIVACY_KEY = "karirfy_web_privacy_mode";

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "dark";
    const saved = localStorage.getItem(KIPRAH_STORAGE_KEYS.theme);
    return saved === "light" ? "light" : "dark";
  });

  const [isPrivacyMode, setIsPrivacyMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(PRIVACY_KEY) === "true";
  });

  const [textScale, setTextScaleState] = useState<QuizFontSize>(() => {
    if (typeof window === "undefined") return "md";
    try {
      const saved = normalizeTextScale(localStorage.getItem(KIPRAH_STORAGE_KEYS.quizFontSize));
      if (saved) return saved;
      return normalizeTextScale(loadModuleProgress().readerFontSize) ?? "md";
    } catch {
      return "md";
    }
  });
  const textScaleRef = useRef<QuizFontSize>(textScale);
  textScaleRef.current = textScale;

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(KIPRAH_STORAGE_KEYS.theme, theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.dataset.textScale = textScale;
    root.dataset.quizFont = textScale;
    try {
      localStorage.setItem(KIPRAH_STORAGE_KEYS.quizFontSize, textScale);
    } catch {
      // ignore storage failure
    }
  }, [textScale]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onModuleProgress = (event: Event) => {
      const detail = (event as CustomEvent<ModuleProgressState | undefined>).detail;
      const next = normalizeTextScale(detail?.readerFontSize);
      if (next) {
        setTextScaleState((prev) => (prev === next ? prev : next));
      }
    };
    window.addEventListener(MODULE_PROGRESS_EVENT, onModuleProgress);
    return () => window.removeEventListener(MODULE_PROGRESS_EVENT, onModuleProgress);
  }, []);

  const setTextScale = useCallback((next: QuizFontSize) => {
    const clean = normalizeTextScale(next) ?? "md";
    setTextScaleState(clean);
    if (typeof window !== "undefined") {
      try {
        if (loadModuleProgress().readerFontSize !== clean) {
          setModuleReaderFontSize(clean);
        }
      } catch {
        // ignore storage failure
      }
    }
  }, []);

  const cycleTextScale = useCallback(() => {
    const idx = TEXT_SCALE_ORDER.indexOf(textScaleRef.current);
    const next = TEXT_SCALE_ORDER[(idx + 1) % TEXT_SCALE_ORDER.length];
    setTextScale(next);
  }, [setTextScale]);

  const setTheme = (next: ThemeMode) => setThemeState(next);
  const toggleTheme = () => setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  const togglePrivacyMode = () =>
    setIsPrivacyMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(PRIVACY_KEY, next ? "true" : "false");
      } catch {
        // ignore storage failure
      }
      return next;
    });

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        isPrivacyMode,
        togglePrivacyMode,
        textScale,
        setTextScale,
        cycleTextScale,
        hasProvider: true,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme() {
  return useContext(ThemeContext);
}
