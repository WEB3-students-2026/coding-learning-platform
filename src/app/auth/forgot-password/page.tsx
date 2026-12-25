"use client";

// صفحة استعادة كلمة المرور: رسالة النجاح عامة دائماً بصيغة شرطية
// حتى لا يستطيع أحد معرفة هل البريد مسجل في المنصة أم لا.

import { useRef, useState, type FormEvent } from "react";
import { AuthAlert, AuthFormShell, AuthLink, AuthSubmitButton, AuthTextField } from "@/components/auth/auth-form-shell";
import { forgotPasswordRequest } from "@/lib/auth/auth-client";
import { validateEmail, type FieldErrors } from "@/lib/auth/validation";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    const emailError = validateEmail(email);
    if (emailError) {
      setErrors({ email: emailError });
      setSent(false);
      window.requestAnimationFrame(() => document.getElementById("forgot-email")?.focus());
      return;
    }

    setErrors({});
    submittingRef.current = true;
    setSubmitting(true);
    try {
      await forgotPasswordRequest(email);
      // نعرض الرسالة نفسها مهما كانت نتيجة الطلب، حمايةً من تعداد الحسابات.
      setSent(true);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <AuthFormShell
      section="forgot"
      title="استعادة كلمة المرور"
      description="أدخل بريدك الإلكتروني وسنرسل إليه رابطاً لتعيين كلمة مرور جديدة إن كان مسجلاً لدينا."
      footer={
        <>
          تذكرت كلمة المرور؟ <AuthLink href="/auth/login">تسجيل الدخول</AuthLink>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {sent ? (
          <AuthAlert
            kind="success"
            message="إذا كان البريد الإلكتروني مسجلاً لدينا، فسيصلك رابط استعادة كلمة المرور قريباً. تحقق أيضاً من مجلد الرسائل غير المرغوبة."
          />
        ) : null}
        <AuthTextField
          id="forgot-email"
          name="email"
          label="البريد الإلكتروني"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
          inputMode="email"
          maxLength={254}
          error={errors.email}
        />
        <AuthSubmitButton submitting={submitting} idleLabel="إرسال رابط الاستعادة" busyLabel="جارٍ إرسال الرابط..." />
        <p className="text-center text-sm">
          ليس لديك حساب؟ <AuthLink href="/auth/register">إنشاء حساب جديد</AuthLink>
        </p>
      </form>
    </AuthFormShell>
  );
}
