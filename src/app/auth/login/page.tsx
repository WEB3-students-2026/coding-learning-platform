"use client";

// صفحة تسجيل الدخول: تحقق واجهة فقط ثم طلب إلى API الخادم عند ربطه.
// رسالة الخطأ عامة دائماً حتى لا تكشف هل البريد مسجل أم كلمة المرور خاطئة.

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AuthAlert, AuthFormShell, AuthLink, AuthSubmitButton, AuthTextField } from "@/components/auth/auth-form-shell";
import { PasswordField } from "@/components/auth/password-field";
import { loginRequest } from "@/lib/auth/auth-client";
import { validateEmail, type FieldErrors } from "@/lib/auth/validation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);

  // نقل التركيز إلى أول حقل خاطئ حتى يصل إليه مستخدم لوحة المفاتيح مباشرة.
  function focusFirstError(nextErrors: FieldErrors) {
    const firstId = nextErrors.email ? "login-email" : nextErrors.password ? "login-password" : null;
    if (firstId) window.requestAnimationFrame(() => document.getElementById(firstId)?.focus());
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    const nextErrors: FieldErrors = {};
    const emailError = validateEmail(email);
    if (emailError) nextErrors.email = emailError;
    // عند الدخول لا نفرض سياسة كلمة المرور الجديدة؛ نتحقق من وجودها فقط
    // حتى لا نمنع حسابات قديمة أو نكشف قواعد لا تخص هذا الحساب.
    if (!password) nextErrors.password = "أدخل كلمة المرور.";
    if (password.length > 128) nextErrors.password = "كلمة المرور طويلة جداً.";
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    try {
      const result = await loginRequest(email, password);
      if (result.ok) {
        // تنقل داخلي ثابت فقط، لا نتبع أي رابط يأتي من الخادم.
        router.replace("/quiz");
        return;
      }
      setFormError("تعذر تسجيل الدخول. تحقق من البريد الإلكتروني وكلمة المرور ثم حاول مرة أخرى.");
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <AuthFormShell
      section="login"
      title="تسجيل الدخول"
      description="أدخل بريدك الإلكتروني وكلمة المرور للوصول إلى حسابك في منصة مدار."
      footer={
        <>
          ليس لديك حساب؟ <AuthLink href="/auth/register">إنشاء حساب جديد</AuthLink>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {formError ? <AuthAlert kind="error" message={formError} /> : null}
        <AuthTextField
          id="login-email"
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
        <PasswordField
          id="login-password"
          name="password"
          label="كلمة المرور"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          error={errors.password}
        />
        <div className="text-left">
          <AuthLink href="/auth/forgot-password">نسيت كلمة المرور؟</AuthLink>
        </div>
        <AuthSubmitButton submitting={submitting} idleLabel="تسجيل الدخول" busyLabel="جارٍ تسجيل الدخول..." />
      </form>
    </AuthFormShell>
  );
}
