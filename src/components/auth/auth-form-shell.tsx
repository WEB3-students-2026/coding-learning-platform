// هيكل بصري مشترك لصفحات الحسابات داخل هيكل الموقع الرئيسي AppShell،
// حتى تظهر الصفحات ضمن المنصة بقائمتها الجانبية وشريطها العلوي،
// وبنفس هوية صفحات الاختبارات وألوانها.

import Link from "next/link";
import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/app-shell";

// لوحة الألوان المعتمدة نفسها في صفحات الاختبارات.
export const AUTH_COLORS = {
  ink: "#28332B",
  primary: "#53634C",
  secondary: "#879477",
  surfaceSoft: "#B8B99A",
  highlight: "#E1D8BC",
  background: "#F7F1E5",
  card: "#FFFFFF",
  error: "#9B2C2C",
  errorBackground: "#FDF0F0",
  success: "#2F5D3A",
  successBackground: "#EEF5EE",
} as const;

// أقسام الحسابات الثلاثة وروابطها الداخلية الثابتة.
const AUTH_SECTIONS = [
  { key: "login", label: "تسجيل الدخول", href: "/auth/login" },
  { key: "register", label: "إنشاء حساب", href: "/auth/register" },
  { key: "forgot", label: "استعادة كلمة المرور", href: "/auth/forgot-password" },
] as const;

export type AuthSection = (typeof AUTH_SECTIONS)[number]["key"] | "reset";

// إطار الصفحة: بطاقة مركزية متجاوبة، عنوان واضح، وتنقل بين الأقسام.
// النصوص كلها تُعرض عبر React فيُهرَّب محتواها تلقائياً دون HTML خام.
export function AuthFormShell({
  section,
  title,
  description,
  children,
  footer,
}: {
  section: AuthSection;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <AppShell active="auth" title="الحسابات" description="إنشاء حساب الطالب ودخوله إلى منصة مدار">
    <div
      dir="rtl"
      className="flex justify-center px-1 py-2 sm:px-4"
      style={{ color: AUTH_COLORS.ink }}
    >
      <div className="w-full max-w-xl">
        <section
          className="rounded-3xl border p-5 shadow-sm sm:p-7"
          style={{ backgroundColor: AUTH_COLORS.card, borderColor: AUTH_COLORS.surfaceSoft }}
          aria-label={title}
        >
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-extrabold">{title}</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7">{description}</p>
          </div>

          {/* تنقل واضح بين الأقسام الثلاثة مع تمييز القسم الحالي لقارئات الشاشة */}
          <nav aria-label="أقسام الحسابات" className="mb-6 grid grid-cols-3 gap-1 rounded-2xl p-1" style={{ backgroundColor: AUTH_COLORS.background }}>
            {AUTH_SECTIONS.map((item) => {
              const current = item.key === section;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className="flex min-h-11 items-center justify-center rounded-xl px-2 text-center text-[13px] font-bold leading-5 outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
                  style={
                    current
                      ? { backgroundColor: AUTH_COLORS.primary, color: "#FFFFFF" }
                      : { color: AUTH_COLORS.ink }
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {children}

          {footer ? <div className="mt-6 border-t pt-4 text-center text-sm leading-7" style={{ borderColor: AUTH_COLORS.highlight }}>{footer}</div> : null}
        </section>

        <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs leading-6">
          <ShieldCheck size={16} aria-hidden="true" style={{ color: AUTH_COLORS.primary }} />
          لا تشارك كلمة مرورك مع أي شخص، ولا نطلبها منك بالبريد أو الرسائل.
        </p>
      </div>
    </div>
    </AppShell>
  );
}

// حقل نصي مشترك بتسمية دائمة وخطأ مرتبط برمجياً بالحقل.
// dir="ltr" لأن البريد واسم المستخدم يُكتبان من اليسار داخل واجهة عربية.
export function AuthTextField({
  id,
  name,
  label,
  type,
  value,
  onChange,
  autoComplete,
  inputMode,
  error,
  hint,
  maxLength,
}: {
  id: string;
  name: string;
  label: string;
  type: "email" | "text";
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  inputMode?: "email" | "text";
  error?: string;
  hint?: string;
  maxLength: number;
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        maxLength={maxLength}
        dir="ltr"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className="min-h-12 w-full rounded-xl border bg-white px-4 text-left text-base outline-none transition focus-visible:ring-2 focus-visible:ring-offset-1 motion-reduce:transition-none"
        style={{ borderColor: error ? AUTH_COLORS.error : AUTH_COLORS.secondary, color: AUTH_COLORS.ink }}
      />
      {hint ? (
        <p id={hintId} className="mt-2 text-xs leading-6">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-sm font-semibold leading-6" style={{ color: AUTH_COLORS.error }}>
          <AlertCircle size={16} className="mt-1 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

// تنبيه عام للنجاح أو الخطأ يُعلن لقارئات الشاشة عبر aria-live،
// ولا يعتمد على اللون وحده بل على أيقونة ونص واضحين.
export function AuthAlert({ kind, message }: { kind: "error" | "success"; message: string }) {
  const isError = kind === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className="flex items-start gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold leading-7"
      style={{
        color: isError ? AUTH_COLORS.error : AUTH_COLORS.success,
        backgroundColor: isError ? AUTH_COLORS.errorBackground : AUTH_COLORS.successBackground,
        borderColor: isError ? AUTH_COLORS.error : AUTH_COLORS.success,
      }}
    >
      {isError ? <AlertCircle size={18} className="mt-1 shrink-0" aria-hidden="true" /> : <CheckCircle2 size={18} className="mt-1 shrink-0" aria-hidden="true" />}
      <span>{message}</span>
    </div>
  );
}

// زر إرسال كبير يتعطل أثناء الطلب لمنع الإرسال المكرر، مع مؤشر تحميل
// يحترم تقليل الحركة ونص يوضح الحالة بدل الاعتماد على الشكل فقط.
export function AuthSubmitButton({ submitting, idleLabel, busyLabel }: { submitting: boolean; idleLabel: string; busyLabel: string }) {
  return (
    <button
      type="submit"
      disabled={submitting}
      aria-disabled={submitting}
      className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-base font-extrabold text-white shadow-sm outline-none transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:transition-none"
      style={{ backgroundColor: AUTH_COLORS.primary }}
    >
      {submitting ? <Loader2 size={20} className="animate-spin motion-reduce:animate-none" aria-hidden="true" /> : null}
      {submitting ? busyLabel : idleLabel}
    </button>
  );
}

// رابط داخلي ثابت بأسلوب موحد وتركيز واضح عند التنقل بلوحة المفاتيح.
export function AuthLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-bold underline decoration-2 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
      style={{ color: AUTH_COLORS.primary }}
    >
      {children}
    </Link>
  );
}
