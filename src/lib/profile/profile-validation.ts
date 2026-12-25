// تحقق من مدخلات تعديل الملف الشخصي ومن أي بيانات خارجية قبل عرضها.
// ملاحظة أمان: تحقق الواجهة لتحسين التجربة فقط، والخادم يعيد التحقق دائماً.

export type ProfileFormValues = { fullName: string; bio: string };
export type ProfileFormErrors = Partial<Record<keyof ProfileFormValues, string>>;

const MAX_NAME = 60;
const MAX_BIO = 280;

export function validateProfileForm(values: ProfileFormValues): ProfileFormErrors {
  const errors: ProfileFormErrors = {};
  const name = values.fullName.trim();
  const bio = values.bio.trim();
  if (name.length < 2) errors.fullName = "أدخل اسماً من حرفين على الأقل.";
  else if (name.length > MAX_NAME) errors.fullName = `الاسم طويل جداً، الحد الأقصى ${MAX_NAME} حرفاً.`;
  else if (/[<>{}]/.test(name)) errors.fullName = "الاسم يحتوي رموزاً غير مسموحة.";
  if (bio.length > MAX_BIO) errors.bio = `النبذة طويلة جداً، الحد الأقصى ${MAX_BIO} حرفاً.`;
  return errors;
}

// تقييد نسبة التقدم بين 0 و100 مهما وصل من الخادم.
export function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

// أرقام آمنة للعرض: لا سالب ولا قيم غير منتهية.
export function safeCount(value: number): number {
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}
