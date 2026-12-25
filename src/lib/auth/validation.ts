// دوال تحقق نقية (Pure Functions) لواجهة الحسابات.
// مهم أمنياً: هذا التحقق لتحسين تجربة المستخدم فقط، وليس حماية.
// يجب على الخادم إعادة التحقق من كل مدخل قبل أي معالجة أو تخزين.

export type FieldErrors = Partial<Record<string, string>>;

// حدود طول معقولة تمنع إدخالات ضخمة غير ضرورية دون إعاقة الاستخدام الطبيعي.
export const AUTH_LIMITS = {
  emailMax: 254,
  usernameMin: 3,
  usernameMax: 30,
  passwordMin: 12,
  passwordMax: 128,
  resetTokenMin: 32,
  resetTokenMax: 256,
} as const;

// التحقق من البريد: نقصّ المسافات الطرفية فقط، ثم فحوص بسيطة واضحة
// دون تعبير نمطي معقد قد يسبب بطئاً أو رفضاً خاطئاً لعناوين صحيحة.
export function validateEmail(raw: string): string | undefined {
  const email = raw.trim();
  if (!email) return "أدخل البريد الإلكتروني.";
  if (email.length > AUTH_LIMITS.emailMax) return "البريد الإلكتروني طويل جداً.";
  if (/\s/.test(email)) return "لا يجوز أن يحتوي البريد الإلكتروني على مسافات.";

  const parts = email.split("@");
  if (parts.length !== 2) return "أدخل بريداً إلكترونياً صحيحاً.";
  const [local, domain] = parts;
  if (!local || local.length > 64) return "أدخل بريداً إلكترونياً صحيحاً.";
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
    return "أدخل بريداً إلكترونياً صحيحاً.";
  }

  const labels = domain.split(".");
  if (labels.length < 2) return "أدخل بريداً إلكترونياً صحيحاً.";
  const labelPattern = /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/;
  if (labels.some((label) => !label || label.length > 63 || !labelPattern.test(label))) {
    return "أدخل بريداً إلكترونياً صحيحاً.";
  }
  const tld = labels[labels.length - 1];
  if (!/^[A-Za-z]{2,}$/.test(tld)) return "أدخل بريداً إلكترونياً صحيحاً.";
  return undefined;
}

// اسم المستخدم بقائمة سماح (Allowlist) ضيقة وواضحة: حروف إنجليزية وأرقام
// وشرطة سفلية ونقطة وشرطة، دون مسافات أو رموز قد تسبب التباساً في الروابط.
export function validateUsername(raw: string): string | undefined {
  const username = raw.trim();
  if (!username) return "أدخل اسم المستخدم.";
  if (username.length < AUTH_LIMITS.usernameMin) return "اسم المستخدم قصير جداً؛ الحد الأدنى 3 أحرف.";
  if (username.length > AUTH_LIMITS.usernameMax) return "اسم المستخدم طويل جداً؛ الحد الأقصى 30 حرفاً.";
  if (!/^[A-Za-z0-9_.-]+$/.test(username)) {
    return "استخدم الحروف الإنجليزية والأرقام و _ و . و - فقط.";
  }
  if (/^[.-]|[.-]$/.test(username) || username.includes("..")) {
    return "لا يبدأ اسم المستخدم أو ينتهي بنقطة أو شرطة، ولا يحتوي نقطتين متتاليتين.";
  }
  return undefined;
}

// كلمة المرور: لا نقصّ مسافاتها أبداً لأنها جزء منها، ونسمح بالمسافات
// وUnicode واللصق من مديري كلمات المرور وفق إرشادات NIST وOWASP الحديثة.
// لا نفرض رموزاً أو أرقاماً قسرية؛ الطول هو العامل الأهم.
export function validatePassword(password: string): string | undefined {
  if (!password) return "أدخل كلمة المرور.";
  if (password.length < AUTH_LIMITS.passwordMin) {
    return "كلمة المرور قصيرة؛ استخدم 12 حرفاً على الأقل، وعبارة طويلة سهلة التذكر خيار جيد.";
  }
  if (password.length > AUTH_LIMITS.passwordMax) return "كلمة المرور طويلة جداً؛ الحد الأقصى 128 حرفاً.";
  return undefined;
}

// تأكيد كلمة المرور يجب أن يطابقها حرفاً بحرف، بما في ذلك المسافات.
export function validatePasswordConfirmation(password: string, confirmation: string): string | undefined {
  if (!confirmation) return "أعد إدخال كلمة المرور للتأكيد.";
  if (confirmation !== password) return "كلمتا المرور غير متطابقتين.";
  return undefined;
}

// مؤشر قوة إرشادي فقط: لا يمنع الإرسال وحده ولا يغني عن فحص الخادم
// لكلمات المرور المسربة أو الشائعة. نعتمد الطول أساساً ثم تنوع الأحرف.
export function passwordStrength(password: string): { score: 0 | 1 | 2 | 3 | 4; label: string } {
  if (!password) return { score: 0, label: "لم تُدخل كلمة مرور بعد" };
  let score = 0;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  if (password.length >= 20) score += 1;
  const variety = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((p) => p.test(password)).length;
  if (variety >= 3) score += 1;
  const bounded = Math.min(4, score) as 0 | 1 | 2 | 3 | 4;
  const labels = ["ضعيفة جداً", "ضعيفة", "متوسطة", "قوية", "قوية جداً"];
  return { score: bounded, label: labels[bounded] };
}

// رمز الاستعادة يُفحص شكله وطوله فقط في الواجهة؛ صلاحيته وانتهاؤه
// واستعماله مرة واحدة قرارات خادمية لا تستطيع الواجهة إثباتها.
export function isValidResetTokenShape(token: string): boolean {
  return (
    token.length >= AUTH_LIMITS.resetTokenMin &&
    token.length <= AUTH_LIMITS.resetTokenMax &&
    /^[A-Za-z0-9_-]+$/.test(token)
  );
}
