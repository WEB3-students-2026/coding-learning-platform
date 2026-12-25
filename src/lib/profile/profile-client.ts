import { previewProfile } from "./profile-data";
import type { StudentProfile } from "./profile-types";

// عميل واجهة فقط: مسارات داخلية ثابتة من نفس الأصل، بلا أسرار وبلا تخزين.
// عند ربط الخادم تُستبدل بيانات العرض المؤقتة بطلب GET إلى /api/profile/me
// مع credentials: "same-origin" وcache: "no-store" ومهلة زمنية،
// ويتحقق الخادم من الجلسة والصلاحية قبل إرجاع أي بيانات شخصية.

export async function loadProfile(): Promise<StudentProfile> {
  return previewProfile;
}

export type SaveProfileResult = { ok: true } | { ok: false; message: string };

// حفظ التعديلات: POST لمسار ثابت، رسالة خطأ عامة لا تكشف تفاصيل داخلية،
// ومنع الإرسال المكرر مسؤولية المكون عبر حالة submitting.
export async function saveProfile(values: { fullName: string; bio: string }): Promise<SaveProfileResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch("/api/profile/me", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      credentials: "same-origin",
      cache: "no-store",
      redirect: "error",
      signal: controller.signal,
    });
    if (!response.ok) return { ok: false, message: "تعذر حفظ التعديلات حالياً، حاول مرة أخرى." };
    return { ok: true };
  } catch {
    return { ok: false, message: "تعذر حفظ التعديلات حالياً، حاول مرة أخرى." };
  } finally {
    clearTimeout(timer);
  }
}
