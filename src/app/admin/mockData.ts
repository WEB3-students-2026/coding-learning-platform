export type Role = "student" | "instructor" | "admin";
export type StatusCode = "PENDING" | "RUNNING" | "AC" | "WA" | "TLE" | "RE" | "CE";

export interface User {
  id: number;
  username: string;
  email: string;
  role: Role;
  xp_points: number;
  current_streak: number;
  last_active_date: string;
  created_at: string;
  status?: "active" | "blocked";
}
export interface Lesson { id: number; title: string }
export interface Module { id: number; title: string; lessons: Lesson[] }
export interface Course {
  id: number; title: string; programming_language: string; difficulty: string;
  is_premium: boolean; is_published: boolean; instructor: string; modules: Module[];
}
export interface Challenge {
  id: number; lesson_id: number; title: string; xp_reward: number;
  time_limit_ms: number; memory_limit_mb: number; test_cases: number;
}
export interface Submission {
  public_id: string; user: string; challenge: string; language: string; status: StatusCode;
  execution_time_ms: number; memory_used_kb: number; created_at: string;
}
export interface Log { id: number; level: "info" | "warn" | "error"; message: string; at: string }

export const ROLES: Record<Role, string> = { student: "طالب", instructor: "مدرّس", admin: "مدير" };

export const STATUS: Record<StatusCode, { label: string; tone: "ok" | "bad" | "wait" }> = {
  PENDING: { label: "بالانتظار", tone: "wait" },
  RUNNING: { label: "قيد التنفيذ", tone: "wait" },
  AC: { label: "مقبول", tone: "ok" },
  WA: { label: "إجابة خاطئة", tone: "bad" },
  TLE: { label: "تجاوز الوقت", tone: "bad" },
  RE: { label: "خطأ أثناء التشغيل", tone: "bad" },
  CE: { label: "خطأ في الترجمة", tone: "bad" },
};

export const USERS: User[] = [
  { id: 1, username: "ahmad_k", email: "ahmad@example.com", role: "student", xp_points: 1240, current_streak: 12, last_active_date: "2026-12-17", created_at: "2026-09-02" },
  { id: 2, username: "lina.s", email: "lina@example.com", role: "student", xp_points: 860, current_streak: 4, last_active_date: "2026-12-16", created_at: "2026-09-10" },
  { id: 3, username: "dr_omar", email: "omar@example.com", role: "instructor", xp_points: 0, current_streak: 0, last_active_date: "2026-12-18", created_at: "2026-08-20" },
  { id: 4, username: "rama_99", email: "rama@example.com", role: "student", xp_points: 2310, current_streak: 31, last_active_date: "2026-12-18", created_at: "2026-08-25" },
  { id: 5, username: "alaa_admin", email: "alaa@example.com", role: "admin", xp_points: 0, current_streak: 0, last_active_date: "2026-12-18", created_at: "2026-08-01" },
  { id: 6, username: "yousef_t", email: "yousef@example.com", role: "student", xp_points: 310, current_streak: 1, last_active_date: "2026-12-10", created_at: "2026-11-02" },
];

export const COURSES: Course[] = [
  {
    id: 1, title: "أساسيات بايثون", programming_language: "Python", difficulty: "مبتدئ", is_premium: false, is_published: true, instructor: "dr_omar",
    modules: [
      { id: 11, title: "المتغيرات والأنواع", lessons: [{ id: 111, title: "ما هو المتغير؟" }, { id: 112, title: "الأعداد والنصوص" }] },
      { id: 12, title: "الشروط والحلقات", lessons: [{ id: 121, title: "جملة if" }, { id: 122, title: "حلقة for" }] },
    ],
  },
  {
    id: 2, title: "هياكل البيانات بلغة C++", programming_language: "C++", difficulty: "متوسط", is_premium: true, is_published: true, instructor: "dr_omar",
    modules: [{ id: 21, title: "المصفوفات والقوائم", lessons: [{ id: 211, title: "المصفوفات" }, { id: 212, title: "القوائم المترابطة" }] }],
  },
  {
    id: 3, title: "تطوير الويب بجافاسكربت", programming_language: "JavaScript", difficulty: "متوسط", is_premium: true, is_published: false, instructor: "dr_omar",
    modules: [{ id: 31, title: "مقدمة في DOM", lessons: [{ id: 311, title: "اختيار العناصر" }] }],
  },
];

export const CHALLENGES: Challenge[] = [
  { id: 1, lesson_id: 122, title: "مجموع الأعداد", xp_reward: 20, time_limit_ms: 1000, memory_limit_mb: 128, test_cases: 6 },
  { id: 2, lesson_id: 211, title: "أكبر عنصر في مصفوفة", xp_reward: 30, time_limit_ms: 1500, memory_limit_mb: 256, test_cases: 8 },
  { id: 3, lesson_id: 121, title: "هل العدد زوجي؟", xp_reward: 10, time_limit_ms: 1000, memory_limit_mb: 128, test_cases: 4 },
];

export const SUBMISSIONS: Submission[] = [
  { public_id: "sub_9fK2a1", user: "rama_99", challenge: "مجموع الأعداد", language: "Python", status: "AC", execution_time_ms: 42, memory_used_kb: 8120, created_at: "2026-12-18 09:41:10" },
  { public_id: "sub_3Lm8zQ", user: "ahmad_k", challenge: "أكبر عنصر في مصفوفة", language: "C++", status: "WA", execution_time_ms: 18, memory_used_kb: 2900, created_at: "2026-12-18 09:40:02" },
  { public_id: "sub_7Qp0xD", user: "lina.s", challenge: "مجموع الأعداد", language: "Python", status: "RUNNING", execution_time_ms: 0, memory_used_kb: 0, created_at: "2026-12-18 09:39:55" },
  { public_id: "sub_1Zc5vB", user: "yousef_t", challenge: "هل العدد زوجي؟", language: "Python", status: "PENDING", execution_time_ms: 0, memory_used_kb: 0, created_at: "2026-12-18 09:39:58" },
  { public_id: "sub_8Hd4nR", user: "ahmad_k", challenge: "أكبر عنصر في مصفوفة", language: "C++", status: "TLE", execution_time_ms: 1500, memory_used_kb: 3100, created_at: "2026-12-18 09:31:20" },
  { public_id: "sub_5Tg6wE", user: "rama_99", challenge: "أكبر عنصر في مصفوفة", language: "C++", status: "CE", execution_time_ms: 0, memory_used_kb: 0, created_at: "2026-12-18 09:20:44" },
  { public_id: "sub_2Ny9uS", user: "lina.s", challenge: "هل العدد زوجي؟", language: "Python", status: "RE", execution_time_ms: 12, memory_used_kb: 7400, created_at: "2026-12-18 09:12:09" },
  { public_id: "sub_6Bv3kM", user: "rama_99", challenge: "هل العدد زوجي؟", language: "Python", status: "AC", execution_time_ms: 30, memory_used_kb: 7900, created_at: "2026-12-17 22:05:31" },
];

export const LOGS: Log[] = [
  { id: 1, level: "info", message: "Judge Worker سحب المحاولة sub_7Qp0xD من الطابور", at: "2026-12-18 09:39:56" },
  { id: 2, level: "warn", message: "المحاولة sub_8Hd4nR تجاوزت الحد الزمني (1500ms)", at: "2026-12-18 09:31:22" },
  { id: 3, level: "error", message: "فشل التحقق من CSRF في طلب /api/submit.php", at: "2026-12-18 08:57:03" },
  { id: 4, level: "info", message: "المدير alaa_admin نشر الدورة «أساسيات بايثون»", at: "2026-12-18 08:30:12" },
  { id: 5, level: "info", message: "تغيير دور المستخدم dr_omar إلى instructor", at: "2026-12-17 20:14:48" },
  { id: 6, level: "warn", message: "اشتراك المستخدم yousef_t انتهى (expired)", at: "2026-12-17 00:00:05" },
];