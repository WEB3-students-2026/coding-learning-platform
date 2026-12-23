import type { Locale, PluralForms } from "./types";

export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match,
  );
}

const pluralRules = new Map<Locale, Intl.PluralRules>();

/** اختيار صيغة الجمع الصحيحة (العربية: صفر/مفرد/مثنى/قلة/كثرة/أخرى). */
export function plural(locale: Locale, count: number, forms: PluralForms): string {
  let rules = pluralRules.get(locale);
  if (!rules) {
    rules = new Intl.PluralRules(locale);
    pluralRules.set(locale, rules);
  }
  const category = rules.select(count);
  return format(forms[category] ?? forms.other, { count });
}
