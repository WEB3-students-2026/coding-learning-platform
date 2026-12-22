"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { dictionary, type Dictionary } from "@/lib/languages/dictionary";
import type { Direction, Locale } from "@/lib/languages/types";

const STORAGE_KEY = "madar-languages-locale-v1";
const CHANGE_EVENT = "madar-languages-locale-change";
const DEFAULT_LOCALE: Locale = "ar";

type LocaleContextValue = {
  locale: Locale;
  dir: Direction;
  t: Dictionary;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

// نسخة احتياطية في الذاكرة إن كان localStorage غير متاح (وضع التصفح الخاص مثلًا).
let memoryLocale: Locale | null = null;

export function isLocale(value: unknown): value is Locale {
  return value === "ar" || value === "en";
}

function readLocale(): Locale {
  if (memoryLocale) return memoryLocale;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored; // أي قيمة أخرى (مثل نص مُعدَّل يدويًا) تُتجاهل
  } catch {
    // التخزين غير متاح: نستخدم اللغة الافتراضية
  }
  return DEFAULT_LOCALE;
}

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      memoryLocale = null;
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, () => DEFAULT_LOCALE);

  const setLocale = useCallback((next: Locale) => {
    if (!isLocale(next)) return;
    memoryLocale = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // نكتفي بالذاكرة
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, dir: locale === "ar" ? "rtl" : "ltr", t: dictionary[locale], setLocale }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale must be used inside <LocaleProvider>");
  return value;
}
