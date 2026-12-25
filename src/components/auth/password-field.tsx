"use client";

// حقل كلمة مرور مع زر إظهار/إخفاء متاح بلوحة المفاتيح وقارئات الشاشة.
// لا يمنع اللصق أبداً حتى يعمل مدير كلمات المرور، ولا يقصّ المسافات.

import { useState } from "react";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { AUTH_COLORS } from "./auth-form-shell";

export function PasswordField({
  id,
  name,
  label,
  value,
  onChange,
  autoComplete,
  error,
  hint,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: "current-password" | "new-password";
  error?: string;
  hint?: string;
}) {
  // حالة الإظهار محلية ومؤقتة، ولا تُحفظ في أي تخزين.
  const [visible, setVisible] = useState(false);
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold">
        {label}
      </label>
      <div className="relative" dir="ltr">
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={128}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="min-h-12 w-full rounded-xl border bg-white py-3 pl-4 pr-14 text-left text-base outline-none transition focus-visible:ring-2 focus-visible:ring-offset-1 motion-reduce:transition-none"
          style={{ borderColor: error ? AUTH_COLORS.error : AUTH_COLORS.secondary, color: AUTH_COLORS.ink }}
        />
        {/* زر إظهار بهدف لمس كافٍ وتسمية وحالة معلنتين لقارئات الشاشة */}
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
          aria-pressed={visible}
          className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg outline-none transition focus-visible:ring-2 motion-reduce:transition-none"
          style={{ color: AUTH_COLORS.primary }}
        >
          {visible ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
        </button>
      </div>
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
