export type Locale = "ar" | "en";
export type Direction = "rtl" | "ltr";

export type LanguageSlug =
  | "php"
  | "sql"
  | "html"
  | "css"
  | "java"
  | "javascript"
  | "python"
  | "csharp";

export type CategoryId = "web" | "data" | "general";
export type LevelId = "beginner" | "intermediate" | "advanced";
export type LevelFilter = "all" | LevelId;
export type SectionId = "intro" | "goals" | "levels" | "lessons" | "exercises" | "progress";
export type ToneId = 1 | 2 | 3 | 4;

/** بيانات تعريف اللغة (هيكلية فقط، ليست محتوى تعليميًا). */
export type LanguageMeta = {
  slug: LanguageSlug;
  name: string;
  symbol: string;
  tone: ToneId;
  category: CategoryId;
  /** أسماء بديلة تُستخدم في البحث فقط. */
  aliases: readonly string[];
};

/** نص بلغتين. العربية إلزامية والإنجليزية اختيارية (تُستخدم العربية عند غيابها). */
export type LocalizedText = { ar: string; en?: string };

export type ContentItem = {
  id: string;
  title: LocalizedText;
  level: LevelId;
  minutes?: number;
};

/** البنية التي سيملؤها فريق المحتوى لكل لغة. */
export type LanguageContent = {
  intro: LocalizedText[];
  goals: LocalizedText[];
  levels: Partial<Record<LevelId, { summary: LocalizedText }>>;
  lessons: ContentItem[];
  exercises: ContentItem[];
};

export type PluralForms = { other: string } & Partial<
  Record<"zero" | "one" | "two" | "few" | "many", string>
>;
