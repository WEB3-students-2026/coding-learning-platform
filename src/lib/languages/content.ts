import type { LanguageContent, LanguageSlug, LevelId, Locale, LocalizedText, ContentItem } from "./types";

/**
 * ============================================================
 *  مساحة فريق المحتوى
 * ============================================================
 * كل لغة أدناه فارغة عمدًا. عند إضافة محتوى تظهر الأقسام تلقائيًا في صفحة اللغة
 * وتتحول بطاقة اللغة من «قيد الإعداد» إلى «متاح»، دون أي تعديل على المكوّنات.
 *
 * الحقول (كلها نصوص عادية؛ يُهرَّب عرضها تلقائيًا ولا يُقبل HTML):
 *   intro:     فقرات المقدمة            -> [{ ar: "...", en: "..." }]
 *   goals:     قائمة الأهداف            -> [{ ar: "...", en: "..." }]
 *   levels:    وصف كل مستوى (اختياري)  -> { beginner: { summary: { ar: "..." } } }
 *   lessons:   عناوين الدروس            -> [{ id: "...", title: { ar: "..." }, level: "beginner", minutes: 10 }]
 *   exercises: عناوين التمارين          -> نفس شكل الدروس
 * المستويات المسموحة: "beginner" | "intermediate" | "advanced".
 * الإنجليزية اختيارية؛ تُعرض العربية عند غيابها.
 */
function createEmptyContent(): LanguageContent {
  return { intro: [], goals: [], levels: {}, lessons: [], exercises: [] };
}

export const languageContent: Record<LanguageSlug, LanguageContent> = {
  php: createEmptyContent(),
  sql: createEmptyContent(),
  html: createEmptyContent(),
  css: createEmptyContent(),
  java: createEmptyContent(),
  javascript: createEmptyContent(),
  python: createEmptyContent(),
  csharp: createEmptyContent(),
};

export function getLanguageContent(slug: LanguageSlug): LanguageContent {
  return languageContent[slug];
}

export function getContentCounts(content: LanguageContent) {
  const lessons = content.lessons.length;
  const exercises = content.exercises.length;
  const hasContent =
    lessons > 0 ||
    exercises > 0 ||
    content.intro.length > 0 ||
    content.goals.length > 0 ||
    Object.keys(content.levels).length > 0;
  return { lessons, exercises, hasContent };
}

export function countByLevel(items: readonly ContentItem[], level: LevelId): number {
  return items.filter((item) => item.level === level).length;
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return locale === "en" && text.en ? text.en : text.ar;
}
