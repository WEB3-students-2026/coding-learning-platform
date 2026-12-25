"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  Code2,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import styles from "../login/auth.module.css";

type Step = "email" | "password" | "success";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>("email");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function handleEmailSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("يرجى إدخال البريد الإلكتروني.");
      return;
    }

    if (!emailPattern.test(email.trim())) {
      setError("يرجى إدخال بريد إلكتروني صحيح.");
      return;
    }

    // محاكاة إرسال رابط الاستعادة لحين ربط النظام بالخادم.
    setMessage("تم تجهيز طلب الاستعادة. يمكنك متابعة الخطوة التالية.");
    setStep("password");
  }

  function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!password) {
      setError("يرجى إدخال كلمة المرور الجديدة.");
      return;
    }

    if (password.length < 8) {
      setError("يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.");
      return;
    }

    if (!confirmPassword) {
      setError("يرجى تأكيد كلمة المرور الجديدة.");
      return;
    }

    if (password !== confirmPassword) {
      setError("كلمتا المرور غير متطابقتين.");
      return;
    }

    // محاكاة نجاح العملية لحين ربط المصادقة الحقيقية.
    setStep("success");
    setMessage("تم تغيير كلمة المرور بنجاح في هذه التجربة.");
  }

  return (
    <main className={styles.page} dir="rtl">
      <div className={styles.container}>
        <section className={styles.welcomePanel}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>
              <Code2 size={23} />
            </span>
            <span>مدار</span>
          </div>

          <div>
            <h1 className={styles.welcomeTitle}>
              استعيدي الوصول إلى حسابك
            </h1>

            <p className={styles.welcomeText}>
              لا تقلقي، سنساعدك على استعادة حسابك ومتابعة رحلة تعلّم
              البرمجة خطوة بخطوة.
            </p>

            <div className={styles.features}>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>
                  <ShieldCheck size={19} />
                </span>
                <span>خطوات بسيطة وآمنة</span>
              </div>

              <div className={styles.feature}>
                <span className={styles.featureIcon}>
                  <LockKeyhole size={19} />
                </span>
                <span>اختاري كلمة مرور جديدة</span>
              </div>
            </div>
          </div>

          <p className={styles.welcomeFooter}>
            مدار — تعلّم البرمجة خطوة بخطوة
          </p>
        </section>

        <section className={styles.formPanel}>
          <div className={styles.formHeader}>
            <span className={styles.logoIcon}>
              {step === "success" ? (
                <CheckCircle2 size={25} />
              ) : (
                <LockKeyhole size={25} />
              )}
            </span>

            <h2 className={styles.formTitle}>
              {step === "email" && "نسيت كلمة المرور؟"}
              {step === "password" && "إنشاء كلمة مرور جديدة"}
              {step === "success" && "تمت العملية بنجاح"}
            </h2>

            <p className={styles.formSubtitle}>
              {step === "email" &&
                "أدخلي بريدك الإلكتروني للبدء باستعادة حسابك."}

              {step === "password" &&
                "أدخلي كلمة المرور الجديدة وأكديها."}

              {step === "success" &&
                "يمكنك الآن العودة إلى صفحة تسجيل الدخول."}
            </p>
          </div>

          {step === "email" && (
            <form className={styles.form} onSubmit={handleEmailSubmit}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  البريد الإلكتروني
                </label>

                <div className={styles.inputWrapper}>
                  <Mail size={19} className={styles.inputIcon} />

                  <input
                    id="email"
                    type="email"
                    className={styles.input}
                    placeholder="example@email.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                  />
                </div>
              </div>

              {error && (
                <p className={styles.error} role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className={styles.submitButton}>
                إرسال طلب الاستعادة
              </button>

              <p className={styles.bottomNote}>
                ستتم إضافة الإرسال الفعلي عبر البريد الإلكتروني عند ربط
                نظام المصادقة.
              </p>
            </form>
          )}

          {step === "password" && (
            <form className={styles.form} onSubmit={handlePasswordSubmit}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="new-password">
                  كلمة المرور الجديدة
                </label>

                <div className={styles.inputWrapper}>
                  <LockKeyhole size={19} className={styles.inputIcon} />

                  <input
                    id="new-password"
                    type={showPassword ? "text" : "password"}
                    className={styles.input}
                    placeholder="8 أحرف على الأقل"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
                    }
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="confirm-password">
                  تأكيد كلمة المرور الجديدة
                </label>

                <div className={styles.inputWrapper}>
                  <LockKeyhole size={19} className={styles.inputIcon} />

                  <input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    className={styles.input}
                    placeholder="أعيدي كتابة كلمة المرور"
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "إخفاء كلمة المرور"
                        : "إظهار كلمة المرور"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p className={styles.error} role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className={styles.submitButton}>
                تغيير كلمة المرور
              </button>

              <button
                type="button"
                className={styles.link}
                onClick={() => {
                  setStep("email");
                  setError("");
                  setMessage("");
                }}
              >
                العودة إلى خطوة البريد الإلكتروني
              </button>
            </form>
          )}

          {step === "success" && (
            <div className={styles.form}>
              <div className={styles.message} role="status">
                <CheckCircle2 size={21} />
                <span>{message}</span>
              </div>

              <Link href="/login" className={styles.submitButton}>
                العودة إلى تسجيل الدخول
              </Link>
            </div>
          )}

          {step !== "success" && message && (
            <p className={styles.message} role="status">
              {message}
            </p>
          )}

          {step !== "success" && (
            <div className={styles.signupPrompt}>
              تذكرت كلمة المرور؟
              <Link href="/login" className={styles.link}>
                تسجيل الدخول
              </Link>
            </div>
          )}

          <p className={styles.bottomNote}>
            © مدار — جميع الحقوق محفوظة
          </p>
        </section>
      </div>
    </main>
  );
}