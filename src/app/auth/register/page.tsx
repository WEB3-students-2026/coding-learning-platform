"use client";

// صفحة إنشاء الحساب: تحقق واضح ومؤشر قوة إرشادي، دون تخزين أي بيانات
// في المتصفح. إنشاء الحساب الفعلي وتأكيد البريد مسؤولية الخادم عند الربط.

import { useRef, useState, type FormEvent } from "react";
import { AuthAlert, AuthFormShell, AuthLink, AuthSubmitButton, AuthTextField, AUTH_COLORS } from "@/components/auth/auth-form-shell";
import { PasswordField } from "@/components/auth/password-field";
import { registerRequest } from "@/lib/auth/auth-client";
import {
  passwordStrength,
  validateEmail,
  validatePassword,
  validatePasswordConfirmation,
  validateUsername,
  type FieldErrors,
} from "@/lib/auth/validation";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const strength = passwordStrength(password);

  function focusFirstError(nextErrors: FieldErrors) {
    const order = ["username", "email", "password", "confirmation"];
    const first = order.find((key) => nextErrors[key]);
    if (first) window.requestAnimationFrame(() => document.getElementById(`register-${first}`)?.focus());
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    const nextErrors: FieldErrors = {};
    const usernameError = validateUsername(username);
    if (usernameError) nextErrors.username = usernameError;
    const emailError = validateEmail(email);
    if (emailError) nextErrors.email = emailError;
    const passwordError = validatePassword(password);
    if (passwordError) nextErrors.password = passwordError;
    // منع كلمة مرور تساوي اسم المستخدم أو بداية البريد تقليلاً للتخمين السهل.
    const emailLocal = email.trim().split("@")[0]?.toLowerCase();
    if (!nextErrors.password && password && (password.toLowerCase() === username.trim().toLowerCase() || password.toLowerCase() === emailLocal)) {
      nextErrors.password = "اختر كلمة مرور مختلفة عن اسم المستخدم والبريد الإلكتروني.";
    }
    const confirmationError = validatePasswordConfirmation(password, confirmation);
    if (confirmationError) nextErrors.confirmation = confirmationError;

    setErrors(nextErrors);
    setFormError("");
    setSuccess(false);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    try {
      const result = await registerRequest(username, email, password);
      if (result.ok) {
        setSuccess(true);
        setPassword("");
        setConfirmation("");
        return;
      }
      // رسالة عامة لا تؤكد وجود بريد أو اسم مستخدم مسجل مسبقاً.
      setFormError("تعذر إنشاء الحساب بهذه البيانات. راجع المدخلات أو جرّب تسجيل الدخول إن كان لديك حساب.");
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <AuthFormShell
      section="register"
      title="إنشاء حساب"
      description="أنشئ حساب طالب جديد لمتابعة التعلم والاختبارات في منصة مدار."
      footer={
        <>
          لديك حساب بالفعل؟ <AuthLink href="/auth/login">تسجيل الدخول</AuthLink>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {formError ? <AuthAlert kind="error" message={formError} /> : null}
        {success ? (
          <AuthAlert kind="success" message="تم استلام طلب إنشاء الحساب. تابع تعليمات تأكيد البريد إن وصلتك، ثم سجل الدخول." />
        ) : null}
        <AuthTextField
          id="register-username"
          name="username"
          label="اسم المستخدم"
          type="text"
          value={username}
          onChange={setUsername}
          autoComplete="username"
          maxLength={30}
          hint="3 إلى 30 حرفاً: حروف إنجليزية وأرقام و _ و . و - فقط."
          error={errors.username}
        />
        <AuthTextField
          id="register-email"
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
        <div>
          <PasswordField
            id="register-password"
            name="password"
            label="كلمة المرور"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            hint="12 حرفاً على الأقل. عبارة طويلة سهلة التذكر أفضل من كلمة قصيرة معقدة، ويمكنك اللصق من مدير كلمات المرور."
            error={errors.password}
          />
          {/* مؤشر قوة نصي وبصري معاً حتى لا يعتمد على اللون فقط */}
          <div className="mt-3" aria-live="polite">
            <div className="flex gap-1" role="meter" aria-label={`قوة كلمة المرور: ${strength.label}`} aria-valuemin={0} aria-valuemax={4} aria-valuenow={strength.score}>
              {[1, 2, 3, 4].map((step) => (
                <span
                  key={step}
                  aria-hidden="true"
                  className="h-2 flex-1 rounded-full"
                  style={{ backgroundColor: step <= strength.score ? AUTH_COLORS.primary : AUTH_COLORS.highlight }}
                />
              ))}
            </div>
            <p className="mt-1.5 text-xs font-semibold">قوة كلمة المرور: {strength.label}</p>
          </div>
        </div>
        <PasswordField
          id="register-confirmation"
          name="confirm-password"
          label="تأكيد كلمة المرور"
          value={confirmation}
          onChange={setConfirmation}
          autoComplete="new-password"
          error={errors.confirmation}
        />
        <AuthSubmitButton submitting={submitting} idleLabel="إنشاء الحساب" busyLabel="جارٍ إنشاء الحساب..." />
      </form>
    </AuthFormShell>
  );
}
