import type { Locale, PluralForms } from "./types";

const ar = {
  localeSwitcher: { label: "لغة الواجهة" },
  categories: { all: "الكل", web: "الويب", data: "البيانات", general: "البرمجة العامة" },
  levels: { all: "كل المستويات", beginner: "مبتدئ", intermediate: "متوسط", advanced: "متقدم" },
  status: { pending: "المحتوى قيد الإعداد", ready: "المحتوى متاح" },
  hub: {
    shellTitle: "اللغات",
    eyebrow: "كتالوج اللغات",
    title: "اختر لغتك البرمجية",
    subtitle: "ثماني لغات في مكان واحد.",
    statLanguages: "لغات برمجية",
    statCategories: "تصنيفات",
    statSections: "أقسام لكل لغة",
    searchLabel: "ابحث عن لغة",
    searchPlaceholder: "ابحث عن لغة، مثل PHP أو بايثون",
    clearSearch: "مسح البحث",
    categoryLabel: "تصفية حسب التصنيف",
    viewLabel: "طريقة العرض",
    gridView: "عرض شبكي",
    listView: "عرض قائمة",
    resultsCount: "المعروض: {count} من {total}",
    listLabel: "قائمة اللغات",
    noResultsTitle: "لا توجد لغات مطابقة",
    noResultsText: "جرّب كلمة بحث أخرى أو اختر تصنيفًا مختلفًا.",
    resetFilters: "إعادة ضبط البحث والتصفية",
  },
};

export type Dictionary = typeof ar;

const en: Dictionary = {
  localeSwitcher: { label: "Interface language" },
  categories: { all: "All", web: "Web", data: "Data", general: "General-purpose" },
  levels: { all: "All levels", beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
  status: { pending: "Content in preparation", ready: "Content available" },
  hub: {
    shellTitle: "Languages",
    eyebrow: "Language catalog",
    title: "Choose your programming language",
    subtitle: "Eight languages in one place.",
    statLanguages: "Programming languages",
    statCategories: "Categories",
    statSections: "Sections per language",
    searchLabel: "Search languages",
    searchPlaceholder: "Search a language, e.g. PHP or Python",
    clearSearch: "Clear search",
    categoryLabel: "Filter by category",
    viewLabel: "View mode",
    gridView: "Grid view",
    listView: "List view",
    resultsCount: "Showing {count} of {total}",
    listLabel: "Languages list",
    noResultsTitle: "No matching languages",
    noResultsText: "Try a different search term or pick another category.",
    resetFilters: "Reset search and filters",
  },
};

export const dictionary: Record<Locale, Dictionary> = { ar, en };

type UnitKey = "lessons" | "exercises" | "levels";

export const unitForms: Record<Locale, Record<UnitKey, PluralForms>> = {
  ar: {
    lessons: { zero: "لا دروس", one: "درس واحد", two: "درسان", few: "{count} دروس", many: "{count} درسًا", other: "{count} درس" },
    exercises: { zero: "لا تمارين", one: "تمرين واحد", two: "تمرينان", few: "{count} تمارين", many: "{count} تمرينًا", other: "{count} تمرين" },
    levels: { zero: "لا مستويات", one: "مستوى واحد", two: "مستويان", few: "{count} مستويات", many: "{count} مستوى", other: "{count} مستوى" },
  },
  en: {
    lessons: { one: "{count} lesson", other: "{count} lessons" },
    exercises: { one: "{count} exercise", other: "{count} exercises" },
    levels: { one: "{count} level", other: "{count} levels" },
  },
};
