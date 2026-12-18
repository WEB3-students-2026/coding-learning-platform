"use client";

import { useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import s from "./admin.module.css";

import {
  USERS,
  COURSES,
  CHALLENGES,
  SUBMISSIONS,
  LOGS,
  STATUS,
  ROLES,
} from "./mockData";

import type {
  User,
  Course,
  Challenge,
  Submission,
  Log,
  Role,
  StatusCode,
} from "./mockData";
import AdminPanel from "./panel";

const SECTIONS = [
  { id: "overview", label: "نظرة عامة" },
  { id: "users", label: "المستخدمون والصلاحيات" },
  { id: "content", label: "المحتوى التعليمي" },
  { id: "judge", label: "مراقبة التحكيم" },
  { id: "settings", label: "إعدادات المنصة" },
  { id: "logs", label: "السجلات" },
];

const cx = (...c: (string | false | undefined)[]) =>
  c.filter(Boolean).join(" ");

function StatusChip({ code }: { code: StatusCode }) {
  const st = STATUS[code];

  return (
    <span className={cx(s.chip, s[st.tone])}>
      {code} · {st.label}
    </span>
  );
}

/* ---------------- نظرة عامة ---------------- */

function Overview({
  users,
  courses,
  submissions,
}: {
  users: User[];
  courses: Course[];
  submissions: Submission[];
}) {
  const ac = submissions.filter((x) => x.status === "AC").length;

  const done = submissions.filter(
    (x) => x.status !== "PENDING" && x.status !== "RUNNING"
  ).length;

  const rate = done ? Math.round((ac / done) * 100) : 0;

  return (
    <>
      <div className={s.stats}>
        <div className={cx(s.stat, s.statMain)}>
          <div className={s.statNum}>{rate}%</div>
          <div className={s.statLbl}>نسبة القبول (AC) في التحكيم</div>
        </div>

        <div className={s.stat}>
          <div className={s.statNum}>{users.length}</div>
          <div className={s.statLbl}>مستخدم مسجّل</div>
        </div>

        <div className={s.stat}>
          <div className={s.statNum}>
            {courses.filter((c) => c.is_published).length}/{courses.length}
          </div>
          <div className={s.statLbl}>دورات منشورة</div>
        </div>

        <div className={s.stat}>
          <div className={s.statNum}>{submissions.length}</div>
          <div className={s.statLbl}>محاولة إرسال</div>
        </div>
      </div>

      <h2 className={s.h2}>آخر المحاولات</h2>

      <div className={cx(s.panel, s.scroll)}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>المستخدم</th>
              <th>التحدي</th>
              <th>الحالة</th>
              <th>الوقت</th>
            </tr>
          </thead>

          <tbody>
            {submissions.slice(0, 5).map((x) => (
              <tr key={x.public_id}>
                <td className={s.mono}>{x.user}</td>
                <td>{x.challenge}</td>
                <td>
                  <StatusChip code={x.status} />
                </td>
                <td className={s.muted}>{x.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ---------------- المستخدمون والصلاحيات ---------------- */

function UsersSection({
  users,
  setUsers,
}: {
  users: User[];
  setUsers: Dispatch<SetStateAction<User[]>>;
}) {
  const [q, setQ] = useState("");
  const [role, setRole] = useState("all");
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const list = useMemo(
    () =>
      users.filter(
        (u) =>
          (role === "all" || u.role === role) &&
          (u.username + u.email)
            .toLowerCase()
            .includes(q.trim().toLowerCase())
      ),
    [users, q, role]
  );

  const changeRole = (id: number, r: Role) => {
    setUsers((p) =>
      p.map((u) => (u.id === id ? { ...u, role: r } : u))
    );
  };

  const remove = (id: number) => {
    setUsers((p) => p.filter((u) => u.id !== id));
    setConfirmId(null);
  };

  return (
    <>
      <div className={s.toolbar}>
        <input
          className={s.input}
          placeholder="ابحث باسم المستخدم أو البريد"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="بحث عن مستخدم"
        />

        <select
          className={s.select}
          value={role}
          onChange={(e) => setRole(e.target.value)}
          aria-label="تصفية حسب الدور"
        >
          <option value="all">كل الأدوار</option>
          {Object.entries(ROLES).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </div>

      <div className={cx(s.panel, s.scroll)}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>اسم المستخدم</th>
              <th>البريد</th>
              <th>الدور (role)</th>
              <th>XP</th>
              <th>الستريك</th>
              <th>آخر نشاط</th>
              <th>إجراءات</th>
            </tr>
          </thead>

          <tbody>
            {list.map((u) => (
              <tr key={u.id}>
                <td className={s.mono}>{u.username}</td>
                <td className={s.mono}>{u.email}</td>

                <td>
                  <select
                    className={s.select}
                    value={u.role}
                    onChange={(e) =>
                      changeRole(u.id, e.target.value as Role)
                    }
                    aria-label={`دور ${u.username}`}
                  >
                    {Object.entries(ROLES).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                </td>

                <td>{u.xp_points}</td>
                <td>{u.current_streak} يوم</td>
                <td className={s.muted}>{u.last_active_date}</td>

                <td>
                  {confirmId === u.id ? (
                    <span className={s.confirm}>
                      حذف هذا المستخدم؟

                      <button
                        className={cx(s.btn, s.btnSmall)}
                        onClick={() => remove(u.id)}
                      >
                        نعم، احذف
                      </button>

                      <button
                        className={cx(
                          s.btn,
                          s.btnGhost,
                          s.btnSmall
                        )}
                        onClick={() => setConfirmId(null)}
                      >
                        إلغاء
                      </button>
                    </span>
                  ) : (
                    <button
                      className={cx(
                        s.btn,
                        s.btnDanger,
                        s.btnSmall
                      )}
                      onClick={() => setConfirmId(u.id)}
                    >
                      حذف
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {list.length === 0 && (
          <div className={s.empty}>
            لا يوجد مستخدمون مطابقون. جرّب تغيير البحث أو الدور.
          </div>
        )}
      </div>
    </>
  );
}

/* ---------------- المحتوى التعليمي ---------------- */

function ContentSection({
  courses,
  setCourses,
  challenges,
  setChallenges,
}: {
  courses: Course[];
  setCourses: Dispatch<SetStateAction<Course[]>>;
  challenges: Challenge[];
  setChallenges: Dispatch<SetStateAction<Challenge[]>>;
}) {
  const [tab, setTab] = useState<"courses" | "challenges">("courses");
  const [open, setOpen] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [cf, setCf] = useState({
    title: "",
    programming_language: "Python",
    difficulty: "مبتدئ",
    is_premium: "false",
  });

  const [ch, setCh] = useState({
    title: "",
    lesson_id: "",
    xp_reward: 10,
    time_limit_ms: 1000,
    memory_limit_mb: 128,
  });

  const lessons = courses.flatMap((c) =>
    c.modules.flatMap((m) =>
      m.lessons.map((l) => ({
        ...l,
        course: c.title,
      }))
    )
  );

  const lessonName = (id: number) =>
    lessons.find((l) => l.id === id)?.title ?? "—";

  const togglePublish = (id: number) => {
    setCourses((p) =>
      p.map((c) =>
        c.id === id
          ? { ...c, is_published: !c.is_published }
          : c
      )
    );
  };

  const deleteCourse = (id: number) => {
    setCourses((p) => p.filter((c) => c.id !== id));
  };

  const addCourse = () => {
    if (!cf.title.trim()) return;

    setCourses((p) => [
      ...p,
      {
        id: Date.now(),
        title: cf.title.trim(),
        programming_language: cf.programming_language,
        difficulty: cf.difficulty,
        is_premium: cf.is_premium === "true",
        is_published: false,
        instructor: "—",
        modules: [],
      },
    ]);

    setCf({ ...cf, title: "" });
    setShowForm(false);
  };

  const addChallenge = () => {
    if (!ch.title.trim() || !ch.lesson_id) return;

    setChallenges((p) => [
      ...p,
      {
        id: Date.now(),
        title: ch.title.trim(),
        lesson_id: Number(ch.lesson_id),
        xp_reward: ch.xp_reward,
        time_limit_ms: ch.time_limit_ms,
        memory_limit_mb: ch.memory_limit_mb,
        test_cases: 0,
      },
    ]);

    setCh({ ...ch, title: "" });
    setShowForm(false);
  };

  const deleteChallenge = (id: number) => {
    setChallenges((p) => p.filter((c) => c.id !== id));
  };

  return (
    <>
      <div className={s.tabs} role="tablist">
        <button
          role="tab"
          aria-selected={tab === "courses"}
          className={cx(s.tab, tab === "courses" && s.tabOn)}
          onClick={() => {
            setTab("courses");
            setShowForm(false);
          }}
        >
          الدورات والدروس
        </button>

        <button
          role="tab"
          aria-selected={tab === "challenges"}
          className={cx(
            s.tab,
            tab === "challenges" && s.tabOn
          )}
          onClick={() => {
            setTab("challenges");
            setShowForm(false);
          }}
        >
          التحديات (التمارين)
        </button>
      </div>

      <div className={s.toolbar}>
        <button
          className={s.btn}
          onClick={() => setShowForm((v) => !v)}
        >
          {tab === "courses" ? "إضافة دورة" : "إضافة تحدٍّ"}
        </button>
      </div>

      {showForm && tab === "courses" && (
        <div className={s.form}>
          <label className={s.field}>
            عنوان الدورة
            <input
              className={s.input}
              value={cf.title}
              onChange={(e) =>
                setCf({ ...cf, title: e.target.value })
              }
            />
          </label>

          <label className={s.field}>
            لغة البرمجة
            <select
              className={s.select}
              value={cf.programming_language}
              onChange={(e) =>
                setCf({
                  ...cf,
                  programming_language: e.target.value,
                })
              }
            >
              {["Python", "C++", "JavaScript", "Java", "PHP"].map(
                (l) => (
                  <option key={l}>{l}</option>
                )
              )}
            </select>
          </label>

          <label className={s.field}>
            المستوى
            <select
              className={s.select}
              value={cf.difficulty}
              onChange={(e) =>
                setCf({ ...cf, difficulty: e.target.value })
              }
            >
              {["مبتدئ", "متوسط", "متقدم"].map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </label>

          <label className={s.field}>
            النوع
            <select
              className={s.select}
              value={cf.is_premium}
              onChange={(e) =>
                setCf({ ...cf, is_premium: e.target.value })
              }
            >
              <option value="false">مجانية</option>
              <option value="true">مدفوعة (premium)</option>
            </select>
          </label>

          <button className={s.btn} onClick={addCourse}>
            حفظ الدورة
          </button>
        </div>
      )}

      {showForm && tab === "challenges" && (
        <div className={s.form}>
          <label className={s.field}>
            عنوان التحدي
            <input
              className={s.input}
              value={ch.title}
              onChange={(e) =>
                setCh({ ...ch, title: e.target.value })
              }
            />
          </label>

          <label className={s.field}>
            الدرس المرتبط
            <select
              className={s.select}
              value={ch.lesson_id}
              onChange={(e) =>
                setCh({ ...ch, lesson_id: e.target.value })
              }
            >
              <option value="">اختر درساً</option>

              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.course} – {l.title}
                </option>
              ))}
            </select>
          </label>

          <label className={s.field}>
            مكافأة XP
            <input
              type="number"
              min="0"
              className={s.input}
              value={ch.xp_reward}
              onChange={(e) =>
                setCh({
                  ...ch,
                  xp_reward: Number(e.target.value),
                })
              }
            />
          </label>

          <label className={s.field}>
            الحد الزمني (ms)
            <input
              type="number"
              min="100"
              className={s.input}
              value={ch.time_limit_ms}
              onChange={(e) =>
                setCh({
                  ...ch,
                  time_limit_ms: Number(e.target.value),
                })
              }
            />
          </label>

          <label className={s.field}>
            حد الذاكرة (MB)
            <input
              type="number"
              min="16"
              className={s.input}
              value={ch.memory_limit_mb}
              onChange={(e) =>
                setCh({
                  ...ch,
                  memory_limit_mb: Number(e.target.value),
                })
              }
            />
          </label>

          <button className={s.btn} onClick={addChallenge}>
            حفظ التحدي
          </button>
        </div>
      )}

      {tab === "courses" ? (
        <div className={s.panel}>
          {courses.length === 0 && (
            <div className={s.empty}>
              لا توجد دورات بعد. أضف أول دورة من الزر أعلاه.
            </div>
          )}

          {courses.map((c) => (
            <div className={s.course} key={c.id}>
              <div className={s.courseHead}>
                <div>
                  <div className={s.courseTitle}>{c.title}</div>

                  <div className={s.muted}>
                    {c.programming_language} · {c.difficulty} ·{" "}
                    {c.is_premium ? "مدفوعة" : "مجانية"} · المدرّس:{" "}
                    {c.instructor}
                  </div>
                </div>

                <div className={s.actions}>
                  <span
                    className={cx(
                      s.chip,
                      c.is_published ? s.ok : s.wait
                    )}
                  >
                    {c.is_published ? "منشورة" : "مسودة"}
                  </span>

                  <button
                    className={cx(
                      s.btn,
                      s.btnGhost,
                      s.btnSmall
                    )}
                    onClick={() => togglePublish(c.id)}
                  >
                    {c.is_published ? "إلغاء النشر" : "نشر"}
                  </button>

                  <button
                    className={cx(
                      s.btn,
                      s.btnGhost,
                      s.btnSmall
                    )}
                    onClick={() =>
                      setOpen(open === c.id ? null : c.id)
                    }
                    aria-expanded={open === c.id}
                  >
                    {open === c.id ? "إخفاء الدروس" : "عرض الدروس"}
                  </button>

                  <button
                    className={cx(
                      s.btn,
                      s.btnDanger,
                      s.btnSmall
                    )}
                    onClick={() => deleteCourse(c.id)}
                  >
                    حذف
                  </button>
                </div>
              </div>

              {open === c.id && (
                <ul className={s.tree}>
                  {c.modules.length === 0 && (
                    <li>لا توجد وحدات بعد.</li>
                  )}

                  {c.modules.map((m) => (
                    <li key={m.id}>
                      {m.title}
                      <ul>
                        {m.lessons.map((l) => (
                          <li key={l.id}>{l.title}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className={cx(s.panel, s.scroll)}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>التحدي</th>
                <th>الدرس</th>
                <th>XP</th>
                <th>الوقت</th>
                <th>الذاكرة</th>
                <th>حالات الاختبار</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {challenges.map((c) => (
                <tr key={c.id}>
                  <td>{c.title}</td>
                  <td className={s.muted}>
                    {lessonName(c.lesson_id)}
                  </td>
                  <td>{c.xp_reward}</td>
                  <td className={s.mono}>{c.time_limit_ms}ms</td>
                  <td className={s.mono}>
                    {c.memory_limit_mb}MB
                  </td>
                  <td>{c.test_cases}</td>
                  <td>
                    <button
                      className={cx(
                        s.btn,
                        s.btnDanger,
                        s.btnSmall
                      )}
                      onClick={() => deleteChallenge(c.id)}
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {challenges.length === 0 && (
            <div className={s.empty}>
              لا توجد تحديات. أضف تحدياً وارتبط به بدرس.
            </div>
          )}
        </div>
      )}
    </>
  );
}

/* ---------------- مراقبة التحكيم ---------------- */

function JudgeSection({
  submissions,
}: {
  submissions: Submission[];
}) {
  const [f, setF] = useState<"all" | StatusCode>("all");

  const count = (k: StatusCode) =>
    submissions.filter((x) => x.status === k).length;

  const list =
    f === "all"
      ? submissions
      : submissions.filter((x) => x.status === f);

  const codes = Object.keys(STATUS) as StatusCode[];

  return (
    <>
      <div className={s.statusGrid}>
        <button
          className={cx(
            s.statusCard,
            f === "all" && s.statusOn
          )}
          onClick={() => setF("all")}
        >
          <span className={s.statusNum}>
            {submissions.length}
          </span>
          كل المحاولات
        </button>

        {codes.map((k) => (
          <button
            key={k}
            className={cx(
              s.statusCard,
              f === k && s.statusOn
            )}
            onClick={() => setF(k)}
          >
            <span className={s.statusNum}>{count(k)}</span>
            {k} · {STATUS[k].label}
          </button>
        ))}
      </div>

      <div className={cx(s.panel, s.scroll)}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>المعرّف</th>
              <th>المستخدم</th>
              <th>التحدي</th>
              <th>اللغة</th>
              <th>الحالة</th>
              <th>الزمن</th>
              <th>الذاكرة</th>
              <th>وقت الإرسال</th>
            </tr>
          </thead>

          <tbody>
            {list.map((x) => (
              <tr key={x.public_id}>
                <td className={s.mono}>{x.public_id}</td>
                <td className={s.mono}>{x.user}</td>
                <td>{x.challenge}</td>
                <td>{x.language}</td>
                <td>
                  <StatusChip code={x.status} />
                </td>
                <td className={s.mono}>
                  {x.execution_time_ms}ms
                </td>
                <td className={s.mono}>
                  {x.memory_used_kb}KB
                </td>
                <td className={s.muted}>{x.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {list.length === 0 && (
          <div className={s.empty}>
            لا توجد محاولات بهذه الحالة الآن.
          </div>
        )}
      </div>
    </>
  );
}

/* ---------------- السجلات ---------------- */

function LogsSection({ logs }: { logs: Log[] }) {
  const [lv, setLv] = useState("all");

  const tone: Record<Log["level"], string> = {
    info: "wait",
    warn: "wait",
    error: "bad",
  };

  const name: Record<Log["level"], string> = {
    info: "معلومة",
    warn: "تنبيه",
    error: "خطأ",
  };

  const list =
    lv === "all"
      ? logs
      : logs.filter((l) => l.level === lv);

  return (
    <>
      <div className={s.toolbar}>
        <select
          className={s.select}
          value={lv}
          onChange={(e) => setLv(e.target.value)}
          aria-label="مستوى السجل"
        >
          <option value="all">كل المستويات</option>
          <option value="info">معلومة</option>
          <option value="warn">تنبيه</option>
          <option value="error">خطأ</option>
        </select>
      </div>

      <div className={cx(s.panel, s.scroll)}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>المستوى</th>
              <th>الحدث</th>
              <th>الوقت</th>
            </tr>
          </thead>

          <tbody>
            {list.map((l) => (
              <tr key={l.id}>
                <td>
                  <span
                    className={cx(
                      s.chip,
                      s[tone[l.level]]
                    )}
                  >
                    {name[l.level]}
                  </span>
                </td>
                <td>{l.message}</td>
                <td className={s.muted}>{l.at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ---------------- الصفحة الرئيسية ---------------- */

export default function AdminDashboard() {
  const [section, setSection] = useState("overview");

  const [users, setUsers] = useState<User[]>(USERS);
  const [courses, setCourses] = useState<Course[]>(COURSES);
  const [challenges, setChallenges] =
    useState<Challenge[]>(CHALLENGES);

  const failing = SUBMISSIONS.filter((x) =>
    ["WA", "TLE", "RE", "CE"].includes(x.status)
  ).length;

  const current =
    SECTIONS.find((x) => x.id === section) ?? SECTIONS[0];

  const leads: Record<string, string> = {
    overview: "ملخص سريع لحالة المنصة.",
    users:
      "غيّر أدوار المستخدمين (طالب، مدرّس، مدير) وابحث عنهم أو احذفهم.",
    content:
      "انشر الدورات واطّلع على وحداتها ودروسها، وأضف تحديات برمجية مرتبطة بالدروس.",
    judge:
      "تابع حالة كل محاولة إرسال من لحظة وصولها إلى الطابور حتى ظهور النتيجة.",
    logs: "أحداث النظام والتنبيهات والأخطاء.",
    settings: "هوية الموقع والخطط والأسعار واللغات والمحتوى.",
  };

  return (
    <div className={s.root}>
      <aside className={s.side}>
        <div>
          <div className={s.brand}>مدار</div>
          <div className={s.brandSub}>لوحة الإدارة</div>
        </div>

        <nav
          className={s.nav}
          aria-label="أقسام لوحة الإدارة"
        >
          {SECTIONS.map((x) => (
            <button
              key={x.id}
              className={cx(
                s.navBtn,
                section === x.id && s.navActive
              )}
              onClick={() => setSection(x.id)}
              aria-current={
                section === x.id ? "page" : undefined
              }
            >
              {x.label}

              {x.id === "judge" && failing > 0 && (
                <span className={s.badge}>{failing}</span>
              )}
            </button>
          ))}
        </nav>

        <div className={s.me}>مسجّل الدخول كمدير</div>
      </aside>

      <main className={s.main}>
        <h1 className={s.h1}>{current.label}</h1>
        <p className={s.lead}>{leads[section]}</p>

        {section === "overview" && (
          <Overview
            users={users}
            courses={courses}
            submissions={SUBMISSIONS}
          />
        )}

        {section === "users" && (
          <UsersSection
            users={users}
            setUsers={setUsers}
          />
        )}

        {section === "content" && (
          <ContentSection
            courses={courses}
            setCourses={setCourses}
            challenges={challenges}
            setChallenges={setChallenges}
          />
        )}

        {section === "judge" && (
          <JudgeSection submissions={SUBMISSIONS} />
        )}

        {section === "logs" && (
          <LogsSection logs={LOGS} />
        )}
        {section === "settings" && (
          <div className={s.settingsWrap}>
            <AdminPanel />
          </div>
        )}
      </main>
    </div>
  );
}