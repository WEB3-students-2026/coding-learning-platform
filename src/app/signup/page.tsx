"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  UserRound,
  AtSign,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  Code2,
  ShieldCheck,
} from "lucide-react";
import styles from "../login/auth.module.css";

export default function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors = {
      fullName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    };

    let hasError = false;

    if (!fullName.trim()) {
      newErrors.fullName = "يرجى إدخال الاسم الكامل.";
      hasError = true;
    } else if (fullName.trim().length < 3) {
      newErrors.fullName = "الاسم يجب أن يتكون من 3 أحرف على الأقل.";
      hasError = true;
    }

    if (!username.trim()) {
      newErrors.username = "يرجى إدخال اسم المستخدم.";
      hasError = true;
    } else if (!/^[a-zA-Z0-9_]{3,20}$/.test(username.trim())) {
      newErrors.username =
        "اسم المستخدم يجب أن يكون من 3 إلى 20 حرفاً أو رقماً، ويمكن استخدام _.";
      hasError = true;
    }

    if (!email.trim()) {
      newErrors.email = "يرجى إدخال البريد الإلكتروني.";
      hasError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "صيغة البريد الإلكتروني غير صحيحة.";
      hasError = true;
    }

    if (!password) {
      newErrors.password = "يرجى إدخال كلمة المرور.";
      hasError = true;
    } else if (password.length < 8) {
      newErrors.password =
        "كلمة المرور يجب أن تتكون من 8 أحرف على الأقل.";
      hasError = true;
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "يرجى تأكيد كلمة المرور.";
      hasError = true;
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "كلمتا المرور غير متطابقتين.";
      hasError = true;
    }

    setErrors(newErrors);
    setMessage("");

    if (hasError) return;

    setMessage(
      "تم التحقق من البيانات بنجاح. إنشاء الحساب الفعلي يحتاج إلى ربط نظام المصادقة."
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <section className={styles.welcomePanel}>
          <div>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>
                <Code2 size={27} />
              </span>
              <span>مدار</span>
            </div>

            <h1 className={styles.welcomeTitle}>
              ابدأ رحلتك في عالم البرمجة!
            </h1>

            <p className={styles.welcomeText}>
              أنشئ حسابك في مدار واكتشف الدورات والتحديات البرمجية،
              وطوّر مهاراتك خطوة بخطوة.
            </p>

            <div className={styles.features}>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>
                  <Code2 size={19} />
                </span>
                تعلّم لغات البرمجة بطريقة تفاعلية.
              </div>

              <div className={styles.feature}>
                <span className={styles.featureIcon}>
                  <ShieldCheck size={19} />
                </span>
                تابع تقدمك وأنجز تحدياتك.
              </div>

              <div className={styles.feature}>
                <span className={styles.featureIcon}>
                  <UserRound size={19} />
                </span>
                امتلك مساحة تعلم خاصة بك.
              </div>
            </div>
          </div>

          <div className={styles.welcomeFooter}>
            مدار — تعلّم البرمجة خطوة بخطوة
          </div>
        </section>

        <section className={styles.formPanel}>
          <div className={styles.formHeader}>
            <h2 className={styles.formTitle}>إنشاء حساب جديد</h2>
            <p className={styles.formSubtitle}>
              أدخل بياناتك للانضمام إلى مجتمع مدار.
            </p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="fullName">
                الاسم الكامل
              </label>

              <div className={styles.inputWrapper}>
                <UserRound className={styles.inputIcon} size={19} />
                <input
                  id="fullName"
                  className={styles.input}
                  type="text"
                  placeholder="أدخل اسمك الكامل"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setErrors((prev) => ({ ...prev, fullName: "" }));
                    setMessage("");
                  }}
                  autoComplete="name"
                />
              </div>

              {errors.fullName && (
                <span className={styles.error}>{errors.fullName}</span>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="username">
                اسم المستخدم
              </label>

              <div className={styles.inputWrapper}>
                <AtSign className={styles.inputIcon} size={19} />
                <input
                  id="username"
                  className={styles.input}
                  type="text"
                  placeholder="مثال: alaa2005"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setErrors((prev) => ({ ...prev, username: "" }));
                    setMessage("");
                  }}
                  autoComplete="username"
                />
              </div>

              {errors.username && (
                <span className={styles.error}>{errors.username}</span>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">
                البريد الإلكتروني
              </label>

              <div className={styles.inputWrapper}>
                <Mail className={styles.inputIcon} size={19} />
                <input
                  id="email"
                  className={styles.input}
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: "" }));
                    setMessage("");
                  }}
                  autoComplete="email"
                />
              </div>

              {errors.email && (
                <span className={styles.error}>{errors.email}</span>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">
                كلمة المرور
              </label>

              <div className={styles.inputWrapper}>
                <LockKeyhole className={styles.inputIcon} size={19} />
                <input
                  id="password"
                  className={styles.input}
                  type={showPassword ? "text" : "password"}
                  placeholder="أدخل كلمة المرور"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors((prev) => ({
                      ...prev,
                      password: "",
                      confirmPassword: "",
                    }));
                    setMessage("");
                  }}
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

              {errors.password && (
                <span className={styles.error}>{errors.password}</span>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="confirmPassword">
                تأكيد كلمة المرور
              </label>

              <div className={styles.inputWrapper}>
                <LockKeyhole className={styles.inputIcon} size={19} />
                <input
                  id="confirmPassword"
                  className={styles.input}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="أعد إدخال كلمة المرور"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setErrors((prev) => ({
                      ...prev,
                      confirmPassword: "",
                    }));
                    setMessage("");
                  }}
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
                      ? "إخفاء تأكيد كلمة المرور"
                      : "إظهار تأكيد كلمة المرور"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              {errors.confirmPassword && (
                <span className={styles.error}>
                  {errors.confirmPassword}
                </span>
              )}
            </div>

            {message && (
              <div className={styles.message} role="status">
                {message}
              </div>
            )}

            <button className={styles.submitButton} type="submit">
              إنشاء الحساب
            </button>
          </form>

          <div className={styles.signupPrompt}>
            لديك حساب بالفعل؟
            <Link href="/login" className={styles.link}>
              تسجيل الدخول
            </Link>
          </div>

          <div className={styles.bottomNote}>
            بإنشائك حساباً، يمكنك البدء برحلتك التعليمية في مدار.
          </div>
        </section>
      </div>
    </main>
  );
}