import type { CategoryId, LanguageMeta, LanguageSlug, LevelId, SectionId } from "./types";

/**
 * قائمة اللغات الثماني بالترتيب المطلوب.
 */
export const LANGUAGES: readonly LanguageMeta[] = [
  { slug: "php", name: "PHP", symbol: "PHP", tone: 1, category: "web", aliases: ["php", "بي اتش بي", "بي إتش بي"] },
  { slug: "sql", name: "SQL", symbol: "SQL", tone: 2, category: "data", aliases: ["sql", "اس كيو ال", "إس كيو إل", "سكل"] },
  { slug: "html", name: "HTML", symbol: "</>", tone: 3, category: "web", aliases: ["html", "اتش تي ام ال", "إتش تي إم إل"] },
  { slug: "css", name: "CSS", symbol: "{ }", tone: 4, category: "web", aliases: ["css", "سي اس اس", "سي إس إس"] },
  { slug: "java", name: "Java", symbol: "JV", tone: 1, category: "general", aliases: ["java", "جافا"] },
  { slug: "javascript", name: "JavaScript", symbol: "JS", tone: 2, category: "web", aliases: ["javascript", "js", "جافا سكريبت", "جافاسكريبت", "جافا سكربت"] },
  { slug: "python", name: "Python", symbol: "PY", tone: 3, category: "general", aliases: ["python", "py", "بايثون", "بيثون"] },
  { slug: "csharp", name: "C#", symbol: "C#", tone: 4, category: "general", aliases: ["c#", "csharp", "c sharp", "سي شارب"] },
];

export const LANGUAGE_SLUGS: readonly LanguageSlug[] = LANGUAGES.map((language) => language.slug);
export const CATEGORY_IDS: readonly CategoryId[] = ["web", "data", "general"];
export const LEVEL_IDS: readonly LevelId[] = ["beginner", "intermediate", "advanced"];
export const SECTION_IDS: readonly SectionId[] = ["intro", "goals", "levels", "lessons", "exercises", "progress"];

export function getLanguage(slug: string): LanguageMeta | undefined {
  return LANGUAGES.find((language) => language.slug === slug);
}

export function getAdjacentLanguages(slug: LanguageSlug) {
  const total = LANGUAGES.length;
  const index = Math.max(0, LANGUAGES.findIndex((language) => language.slug === slug));
  return {
    prev: LANGUAGES[(index + total - 1) % total],
    next: LANGUAGES[(index + 1) % total],
  };
}
