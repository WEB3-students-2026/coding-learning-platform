"use client";

// صفحة تعيين كلمة مرور جديدة من رابط الاستعادة.
// الرمز يُقرأ مرة واحدة في ذاكرة الصفحة ثم يُزال من شريط العنوان فوراً،
// ولا يُخزن في المتصفح ولا يُسجل، وصلاحيته الفعلية يقررها الخادم فقط.

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AuthAlert, AuthFormShell, AuthLink, AuthSubmitButton, AUTH_COLORS } from "@/components/auth/auth-form-shell";
import { PasswordField } from "@/components/auth/password-field";
import { resetPasswordRequest } from "@/lib/auth/auth-client";
import {
  isValidResetTokenShape,
  passwordStrength,
  validatePassword,
  validatePasswordConfirmation,
  type FieldErrors,
} from "@/lib/auth/validation";

export default function ResetPasswordPage() {
  const [token, setToken] = useState("");
  const [tokenChecked, setTokenChecked] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const strength = passwordStrength(password);

  useEffect(() => {
    // قراءة الرمز من رابط الاستعادة دون طباعته أو حفظه في أي مكان.
    const params = new URLSearchParams(window.location.search);
    const rawToken = params.get("token") ?? "";
    if (isValidResetTokenShape(rawToken)) setToken(rawToken);
    // إزالة الرمز من شريط العنوان وسجل التصفح الظاهر فور قراءته
    // حتى لا يبقى مكشوفاً في لقطات الشاشة أو عند مشاركة الرابط.
    window.history.replaceState(null, "", window.location.pathname);
    setTokenChecked(true);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current || !token) return;

    const nextErrors: FieldErrors = {};
    const passwordError = validatePassword(password);
    if (passwordError) nextErrors.password = passwordError;
    const confirmationError = validatePasswordConfirmation(password, confirmation);
    if (confirmationError) nextErrors.confirmation = confirmationError;
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length > 0) {
      const firstId = nextErrors.password ? "reset-password" : "reset-confirmation";
      window.requestAnimationFrame(() => document.getElementById(firstId)?.focus());
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    try {
      const result = await resetPasswordRequest(token, password);
      if (result.ok) {
        setSuccess(true);
        setToken("");
        setPassword("");
        setConfirmation("");
        return;
      }
      setFormError("تعذر تعيين كلمة المرور. قد يكون رابط الاستعادة منتهياً أو مستعملاً من قبل؛ اطلب رابطاً جديداً.");
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  const tokenMissing = tokenChecked && !token && !success;

  return (
    <AuthFormShell
      section="reset"
      title="تعيين كلمة مرور جديدة"
      description="اختر كلمة مرور طويلة وفريدة لا تستخدمها في موقع آخر."
      footer={
        <>
          العودة إلى <AuthLink href="/auth/login">تسجيل الدخول</AuthLink>
        </>
      }
    >
      {success ? (
        <div className="space-y-5">
          <AuthAlert kind="success" message="تم تعيين كلمة المرور الجديدة بنجاح. يمكنك الآن تسجيل الدخول بها." />
          <p className="text-center">
            <AuthLink href="/auth/login">الذهاب إلى تسجيل الدخول</AuthLink>
          </p>
        </div>
      ) : tokenMissing ? (
        <div className="space-y-5">
          <AuthAlert kind="error" message="رابط الاستعادة غير صالح أو منتهي الصلاحية. اطلب رابطاً جديداً من صفحة استعادة كلمة المرور." />
          <p className="text-center">
            <AuthLink href="/auth/forgot-password">طلب رابط استعادة جديد</AuthLink>
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {formError ? <AuthAlert kind="error" message={formError} /> : null}
          <div>
            <PasswordField
              id="reset-password"
              name="new-password"
              label="كلمة المرور الجديدة"
              value={password}
              onChange={setPassword}
              autoComplete="new-password"
              hint="12 حرفاً على الأقل، ويمكنك اللصق من مدير كلمات المرور."
              error={errors.password}
            />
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
            id="reset-confirmation"
            name="confirm-new-password"
            label="تأكيد كلمة المرور الجديدة"
            value={confirmation}
            onChange={setConfirmation}
            autoComplete="new-password"
            error={errors.confirmation}
          />
          <AuthSubmitButton submitting={submitting} idleLabel="تعيين كلمة المرور" busyLabel="جارٍ تعيين كلمة المرور..." />
        </form>
      )}
    </AuthFormShell>
  );
}
