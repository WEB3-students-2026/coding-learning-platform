import type { LanguageMeta } from "./types";

export const MAX_QUERY_LENGTH = 60;

const DIACRITICS = /[\u064B-\u065F\u0670\u0640]/g; // التشكيل والتطويل
const BIDI_CONTROLS = /[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;

/** توحيد النص العربي/الإنجليزي لمطابقة متساهلة (أ/إ/آ، ى/ي، ة/ه، التشكيل). */
export function normalizeText(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(BIDI_CONTROLS, "")
    .replace(DIACRITICS, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
}

/** يقص الإدخال إلى الحد المسموح. النتيجة تُعرض دائمًا عبر React فتُهرَّب تلقائيًا. */
export function sanitizeQuery(raw: string): string {
  return raw.slice(0, MAX_QUERY_LENGTH);
}

export function matchesQuery(language: LanguageMeta, query: string): boolean {
  const needle = normalizeText(query);
  if (!needle) return true;
  const compactNeedle = needle.replace(/ /g, "");
  return [language.name, ...language.aliases].some((candidate) => {
    const value = normalizeText(candidate);
    return value.includes(needle) || value.replace(/ /g, "").includes(compactNeedle);
  });
}
