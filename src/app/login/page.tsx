"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
  ArrowLeft,
  Code2,
  ShieldCheck,
} from "lucide-react";
import styles from "./auth.module.css";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({
    identifier: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors = {
      identifier: "",
      password: "",
    };

    if (!identifier.trim()) {
      newErrors.identifier =
        "يرجى إدخال البريد الإلكتروني أو اسم المستخدم";
    }

    if (!password) {
      newErrors.password = "يرجى إدخال كلمة المرور";
    } else if (password.length < 8) {
      newErrors.password =
        "كلمة المرور يجب أن تتكون من 8 أحرف على الأقل";
    }

    setErrors(newErrors);
    setMessage("");

    if (newErrors.identifier || newErrors.password) {
      return;
    }

    setMessage(
      "تم التحقق من البيانات بنجاح. تسجيل الدخول الفعلي يحتاج إلى ربط نظام المصادقة."
    );
  }

  return (
    <main className={styles.authPage} dir="rtl">
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandIcon}>
            <Code2 size={23} />
          </span>

          <span className={styles.brandText}>
            <strong>مدار</strong>
            <small>مساحة تعلّم البرمجة</small>
          </span>
        </Link>

        <Link href="/" className={styles.homeLink}>
          العودة إلى المنصة
          <ArrowLeft size={16} />
        </Link>
      </header>

      <section className={styles.authLayout}>
        <div className={styles.welcomePanel}>
          <div className={styles.welcomeIcon}>
            <Code2 size={30} />
          </div>

          <span className={styles.welcomeLabel}>
            مرحباً بك في مدار
          </span>

          <h1>
            رحلتك في عالم البرمجة
            <br />
            تبدأ من هنا.
          </h1>

          <p>
            سجّل دخولك وتابع رحلتك التعليمية،
            واكتشف مهارات جديدة وحقق إنجازاتك
            خطوة بخطوة.
          </p>

          <div className={styles.features}>
            <div className={styles.featureItem}>
              <span className={styles.featureIcon}>
                <Code2 size={19} />
              </span>

              <span>
                <strong>تعلّم تفاعلي</strong>
                <small>دروس وتطبيقات عملية</small>
              </span>
            </div>

            <div className={styles.featureItem}>
              <span className={styles.featureIcon}>
                <ShieldCheck size={19} />
              </span>

              <span>
                <strong>تابع تقدمك</strong>
                <small>إنجازاتك في مكان واحد</small>
              </span>
            </div>
          </div>

          <div className={styles.decorativeCircle} />
          <div className={styles.decorativeCircleSmall} />
        </div>

        <div className={styles.formPanel}>
          <div className={styles.formHeading}>
            <span className={styles.formEyebrow}>
              أهلاً بعودتك
            </span>

            <h2>تسجيل الدخول</h2>

            <p>
              أدخل بيانات حسابك للمتابعة إلى منصة مدار.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.fieldGroup}>
              <label htmlFor="identifier">
                البريد الإلكتروني أو اسم المستخدم
              </label>

              <div className={styles.inputWrapper}>
                <UserRound size={19} />

                <input
                  id="identifier"
                  type="text"
                  placeholder="أدخل بريدك أو اسم المستخدم"
                  value={identifier}
                  onChange={(event) => {
                    setIdentifier(event.target.value);

                    setErrors((previous) => ({
                      ...previous,
                      identifier: "",
                    }));

                    setMessage("");
                  }}
                  autoComplete="username"
                  aria-invalid={!!errors.identifier}
                />
              </div>

              {errors.identifier && (
                <span className={styles.errorText}>
                  {errors.identifier}
                </span>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <div className={styles.labelRow}>
                <label htmlFor="password">
                  كلمة المرور
                </label>

                <Link href="/forgot-password">
                  نسيت كلمة المرور؟
                </Link>
              </div>

              <div className={styles.inputWrapper}>
                <LockKeyhole size={19} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="أدخل كلمة المرور"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);

                    setErrors((previous) => ({
                      ...previous,
                      password: "",
                    }));

                    setMessage("");
                  }}
                  autoComplete="current-password"
                  aria-invalid={!!errors.password}
                />

                <button
                  type="button"
                  className={styles.visibilityButton}
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword
                      ? "إخفاء كلمة المرور"
                      : "إظهار كلمة المرور"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              {errors.password && (
                <span className={styles.errorText}>
                  {errors.password}
                </span>
              )}
            </div>

            <label className={styles.rememberRow}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) =>
                  setRememberMe(event.target.checked)
                }
              />

              <span>تذكرني</span>
            </label>

            {message && (
              <div
                className={styles.successMessage}
                role="status"
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              className={styles.submitButton}
            >
              تسجيل الدخول
              <ArrowLeft size={18} />
            </button>
          </form>

          <div className={styles.divider}>
            <span>أو</span>
          </div>

          <p className={styles.signupPrompt}>
            ليس لديك حساب؟
            <Link href="/signup">
              إنشاء حساب جديد
            </Link>
          </p>

          <div className={styles.securityNote}>
            <ShieldCheck size={16} />
            <span>
              بياناتك الشخصية مهمة بالنسبة لنا
            </span>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        © {new Date().getFullYear()} مدار - جميع الحقوق محفوظة
      </footer>
    </main>
  );
}