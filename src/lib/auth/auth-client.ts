// عميل API آمن لواجهة الحسابات، جاهز للربط مع Backend لاحقاً.
// لا يخزن كلمات مرور أو رموزاً، ولا يسجل أي بيانات حساسة، ولا يثق
// بأي رابط أو إعادة توجيه تأتي من الخادم.

// مسارات نسبية ثابتة من نفس الأصل (Same-Origin) فقط؛ لا روابط خارجية
// ولا مسارات تُبنى من مدخلات المستخدم أو من استجابة الخادم.
const AUTH_ENDPOINTS = {
  login: "/api/auth/login",
  register: "/api/auth/register",
  forgotPassword: "/api/auth/forgot-password",
  resetPassword: "/api/auth/reset-password",
} as const;

type AuthAction = keyof typeof AUTH_ENDPOINTS;

// نتيجة مبسطة لا تعرض تفاصيل داخلية من الخادم على المستخدم.
export type AuthResult = { ok: boolean; status: number };

const REQUEST_TIMEOUT_MS = 15_000;

// إرسال JSON بطريقة POST مع مهلة زمنية وإلغاء تلقائي عند تجاوزها.
// credentials: "same-origin" يسمح للخادم بتعيين جلسة HttpOnly Cookie
// دون أن تلمس الواجهة قيمة الجلسة أو تخزنها.
async function postAuth(action: AuthAction, payload: Record<string, string>): Promise<AuthResult> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(AUTH_ENDPOINTS[action], {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
      redirect: "error",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    // لا نقرأ نص الاستجابة ولا نعرضه؛ يكفي رمز الحالة لاتخاذ قرار عام وآمن.
    return { ok: response.ok, status: response.status };
  } catch {
    // أخطاء الشبكة والمهلة وإعادة التوجيه غير المتوقعة تُعامل كلها برسالة عامة.
    return { ok: false, status: 0 };
  } finally {
    window.clearTimeout(timeout);
  }
}

// تسجيل الدخول: تُرسل كلمة المرور كما هي دون قصّ مسافاتها.
export function loginRequest(email: string, password: string): Promise<AuthResult> {
  return postAuth("login", { email: email.trim(), password });
}

// إنشاء الحساب: نقصّ البريد واسم المستخدم فقط، لا كلمة المرور.
export function registerRequest(username: string, email: string, password: string): Promise<AuthResult> {
  return postAuth("register", { username: username.trim(), email: email.trim(), password });
}

// طلب الاستعادة: الواجهة تعرض رسالة عامة دائماً مهما كانت النتيجة
// حتى لا تكشف هل البريد مسجل أم لا (منع User Enumeration).
export function forgotPasswordRequest(email: string): Promise<AuthResult> {
  return postAuth("forgotPassword", { email: email.trim() });
}

// تعيين كلمة مرور جديدة: الرمز يبقى في ذاكرة الصفحة فقط ويُرسل في جسم
// الطلب، لا في رابط ولا في أي تخزين محلي.
export function resetPasswordRequest(token: string, password: string): Promise<AuthResult> {
  return postAuth("resetPassword", { token, password });
}
