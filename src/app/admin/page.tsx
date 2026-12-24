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
  { id: "badges", label: "إدارة الشارات" },
  { id: "judge", label: "مراقبة التحكيم" },
  { id: "settings", label: "إعدادات المنصة" },
  { id: "logs", label: "السجلات" },
];

const cx = (...c: (string | false | undefined)[]) =>
  c.filter(Boolean).join(" ");

/* ---------------- أنواع الشارات ---------------- */

type BadgeItem = {
  id: number;
  name: string;
  description: string;
  xp: number;
  active: boolean;
};

/* ---------------- شارة حالة التحكيم ---------------- */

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

  const toggleStatus = (id: number) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? {
              ...u,
              status: u.status === "blocked" ? "active" : "blocked",
            }
          : u
      )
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
              <th>الحالة</th>
              <th>إجراءات</th>
            </tr>
          </thead>

          <tbody>
            {list.map((u) => {
              const isBlocked = u.status === "blocked";

              return (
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
                    <span
                      className={cx(
                        s.chip,
                        isBlocked ? s.bad : s.ok
                      )}
                    >
                      {isBlocked ? "محظور" : "مفعّل"}
                    </span>

                    <button
                      className={cx(s.btn, s.btnGhost, s.btnSmall)}
                      onClick={() => toggleStatus(u.id)}
                    >
                      {isBlocked ? "إلغاء الحظر" : "حظر"}
                    </button>
                  </td>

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
                          className={cx(s.btn, s.btnGhost, s.btnSmall)}
                          onClick={() => setConfirmId(null)}
                        >
                          إلغاء
                        </button>
                      </span>
                    ) : (
                      <button
                        className={cx(s.btn, s.btnDanger, s.btnSmall)}
                        onClick={() => setConfirmId(u.id)}
                      >
                        حذف
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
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

  const [editingCourseId, setEditingCourseId] = useState<number | null>(null);
  const [editingChallengeId, setEditingChallengeId] = useState<number | null>(null);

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

  /* إعادة ضبط نموذج الدورة */

  const resetCourseForm = () => {
    setCf({
      title: "",
      programming_language: "Python",
      difficulty: "مبتدئ",
      is_premium: "false",
    });
    setEditingCourseId(null);
    setShowForm(false);
  };

  /* إعادة ضبط نموذج التحدي */

  const resetChallengeForm = () => {
    setCh({
      title: "",
      lesson_id: "",
      xp_reward: 10,
      time_limit_ms: 1000,
      memory_limit_mb: 128,
    });
    setEditingChallengeId(null);
    setShowForm(false);
  };

  /* نشر الدورة وإلغاء نشرها */

  const togglePublish = (id: number) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id
          ? { ...course, is_published: !course.is_published }
          : course
      )
    );
  };

  /* فتح نموذج تعديل الدورة */

  const editCourse = (course: Course) => {
    setCf({
      title: course.title,
      programming_language: course.programming_language,
      difficulty: course.difficulty,
      is_premium: course.is_premium ? "true" : "false",
    });

    setEditingCourseId(course.id);
    setEditingChallengeId(null);
    setTab("courses");
    setShowForm(true);
  };

  /* إضافة دورة أو حفظ تعديلها */

  const saveCourse = () => {
    if (!cf.title.trim()) {
      alert("يرجى إدخال عنوان الدورة.");
      return;
    }

    if (editingCourseId !== null) {
      setCourses((prev) =>
        prev.map((course) =>
          course.id === editingCourseId
            ? {
                ...course,
                title: cf.title.trim(),
                programming_language: cf.programming_language,
                difficulty: cf.difficulty,
                is_premium: cf.is_premium === "true",
              }
            : course
        )
      );
    } else {
      setCourses((prev) => [
        ...prev,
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
    }

    resetCourseForm();
  };

  /* حذف الدورة والتحديات المرتبطة بدروسها */

  const deleteCourse = (id: number) => {
    const course = courses.find((item) => item.id === id);

    if (!window.confirm(`هل تريد حذف الدورة "${course?.title ?? ""}"؟`)) {
      return;
    }

    const courseLessonIds =
      course?.modules.flatMap((module) =>
        module.lessons.map((lesson) => lesson.id)
      ) ?? [];

    setCourses((prev) => prev.filter((item) => item.id !== id));

    setChallenges((prev) =>
      prev.filter(
        (challenge) => !courseLessonIds.includes(challenge.lesson_id)
      )
    );

    if (editingCourseId === id) resetCourseForm();
    setOpen(null);
  };

  /* فتح نموذج تعديل التحدي */

  const editChallenge = (challenge: Challenge) => {
    setCh({
      title: challenge.title,
      lesson_id: String(challenge.lesson_id),
      xp_reward: challenge.xp_reward,
      time_limit_ms: challenge.time_limit_ms,
      memory_limit_mb: challenge.memory_limit_mb,
    });

    setEditingChallengeId(challenge.id);
    setEditingCourseId(null);
    setTab("challenges");
    setShowForm(true);
  };

  /* إضافة تحدٍ أو حفظ تعديله */

  const saveChallenge = () => {
    if (!ch.title.trim() || !ch.lesson_id) {
      alert("يرجى إدخال عنوان التحدي واختيار الدرس.");
      return;
    }

    if (editingChallengeId !== null) {
      setChallenges((prev) =>
        prev.map((challenge) =>
          challenge.id === editingChallengeId
            ? {
                ...challenge,
                title: ch.title.trim(),
                lesson_id: Number(ch.lesson_id),
                xp_reward: ch.xp_reward,
                time_limit_ms: ch.time_limit_ms,
                memory_limit_mb: ch.memory_limit_mb,
              }
            : challenge
        )
      );
    } else {
      setChallenges((prev) => [
        ...prev,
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
    }

    resetChallengeForm();
  };

  /* حذف التحدي */

  const deleteChallenge = (id: number) => {
    const challenge = challenges.find((item) => item.id === id);

    if (!window.confirm(`هل تريد حذف التحدي "${challenge?.title ?? ""}"؟`)) {
      return;
    }

    setChallenges((prev) =>
      prev.filter((item) => item.id !== id)
    );

    if (editingChallengeId === id) resetChallengeForm();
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
            setEditingCourseId(null);
            setEditingChallengeId(null);
          }}
        >
          الدورات والدروس
        </button>

        <button
          role="tab"
          aria-selected={tab === "challenges"}
          className={cx(s.tab, tab === "challenges" && s.tabOn)}
          onClick={() => {
            setTab("challenges");
            setShowForm(false);
            setEditingCourseId(null);
            setEditingChallengeId(null);
          }}
        >
          التحديات (التمارين)
        </button>
      </div>

      <div className={s.toolbar}>
        <button
          className={s.btn}
          onClick={() => {
            if (showForm) {
              tab === "courses"
                ? resetCourseForm()
                : resetChallengeForm();
            } else {
              tab === "courses"
                ? resetCourseForm()
                : resetChallengeForm();

              setShowForm(true);
            }
          }}
        >
          {showForm
            ? "إغلاق النموذج"
            : tab === "courses"
              ? "إضافة دورة"
              : "إضافة تحدٍّ"}
        </button>
      </div>

      {/* نموذج إضافة وتعديل الدورة */}

      {showForm && tab === "courses" && (
        <div className={s.form}>
          <h2 className={s.h2}>
            {editingCourseId !== null
              ? "تعديل بيانات الدورة"
              : "إضافة دورة جديدة"}
          </h2>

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
              {["Python", "C++", "JavaScript", "Java", "PHP", "HTML + CSS"].map(
                (language) => (
                  <option key={language}>{language}</option>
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
              {["مبتدئ", "متوسط", "متقدم"].map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
          </label>

          <label className={s.field}>
            نوع الدورة
            <select
              className={s.select}
              value={cf.is_premium}
              onChange={(e) =>
                setCf({ ...cf, is_premium: e.target.value })
              }
            >
              <option value="false">مجانية</option>
              <option value="true">مدفوعة</option>
            </select>
          </label>

          <div className={s.actions}>
            <button className={s.btn} onClick={saveCourse}>
              {editingCourseId !== null
                ? "حفظ التعديلات"
                : "حفظ الدورة"}
            </button>

            <button
              className={cx(s.btn, s.btnGhost)}
              onClick={resetCourseForm}
            >
              إلغاء
            </button>
          </div>
        </div>
      )}

      {/* نموذج إضافة وتعديل التحدي */}

      {showForm && tab === "challenges" && (
        <div className={s.form}>
          <h2 className={s.h2}>
            {editingChallengeId !== null
              ? "تعديل بيانات التحدي"
              : "إضافة تحدٍ جديد"}
          </h2>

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

              {lessons.map((lesson) => (
                <option key={lesson.id} value={lesson.id}>
                  {lesson.course} – {lesson.title}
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
                  xp_reward: Math.max(0, Number(e.target.value)),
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
                  time_limit_ms: Math.max(100, Number(e.target.value)),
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
                  memory_limit_mb: Math.max(16, Number(e.target.value)),
                })
              }
            />
          </label>

          <div className={s.actions}>
            <button className={s.btn} onClick={saveChallenge}>
              {editingChallengeId !== null
                ? "حفظ التعديلات"
                : "حفظ التحدي"}
            </button>

            <button
              className={cx(s.btn, s.btnGhost)}
              onClick={resetChallengeForm}
            >
              إلغاء
            </button>
          </div>
        </div>
      )}

      {/* قائمة الدورات */}

      {tab === "courses" ? (
        <div className={s.panel}>
          {courses.length === 0 && (
            <div className={s.empty}>
              لا توجد دورات بعد. أضف أول دورة من الزر أعلاه.
            </div>
          )}

          {courses.map((course) => (
            <div className={s.course} key={course.id}>
              <div className={s.courseHead}>
                <div>
                  <div className={s.courseTitle}>{course.title}</div>

                  <div className={s.muted}>
                    {course.programming_language} · {course.difficulty} ·{" "}
                    {course.is_premium ? "مدفوعة" : "مجانية"} · المدرّس:{" "}
                    {course.instructor}
                  </div>
                </div>

                <div className={s.actions}>
                  <span
                    className={cx(
                      s.chip,
                      course.is_published ? s.ok : s.wait
                    )}
                  >
                    {course.is_published ? "منشورة" : "مسودة"}
                  </span>

                  <button
                    className={cx(s.btn, s.btnGhost, s.btnSmall)}
                    onClick={() => togglePublish(course.id)}
                  >
                    {course.is_published ? "إلغاء النشر" : "نشر"}
                  </button>

                  <button
                    className={cx(s.btn, s.btnGhost, s.btnSmall)}
                    onClick={() => editCourse(course)}
                  >
                    تعديل
                  </button>

                  <button
                    className={cx(s.btn, s.btnGhost, s.btnSmall)}
                    onClick={() =>
                      setOpen(open === course.id ? null : course.id)
                    }
                    aria-expanded={open === course.id}
                  >
                    {open === course.id ? "إخفاء الدروس" : "عرض الدروس"}
                  </button>

                  <button
                    className={cx(s.btn, s.btnDanger, s.btnSmall)}
                    onClick={() => deleteCourse(course.id)}
                  >
                    حذف
                  </button>
                </div>
              </div>

              {open === course.id && (
                <ul className={s.tree}>
                  {course.modules.length === 0 && (
                    <li>لا توجد وحدات بعد.</li>
                  )}

                  {course.modules.map((module) => (
                    <li key={module.id}>
                      {module.title}
                      <ul>
                        {module.lessons.map((lesson) => (
                          <li key={lesson.id}>{lesson.title}</li>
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
        /* قائمة التحديات */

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
                <th>الإجراءات</th>
              </tr>
            </thead>

            <tbody>
              {challenges.map((challenge) => (
                <tr key={challenge.id}>
                  <td>{challenge.title}</td>
                  <td className={s.muted}>
                    {lessonName(challenge.lesson_id)}
                  </td>
                  <td>{challenge.xp_reward}</td>
                  <td className={s.mono}>
                    {challenge.time_limit_ms}ms
                  </td>
                  <td className={s.mono}>
                    {challenge.memory_limit_mb}MB
                  </td>
                  <td>{challenge.test_cases}</td>
                  <td>
                    <div className={s.actions}>
                      <button
                        className={cx(s.btn, s.btnGhost, s.btnSmall)}
                        onClick={() => editChallenge(challenge)}
                      >
                        تعديل
                      </button>

                      <button
                        className={cx(s.btn, s.btnDanger, s.btnSmall)}
                        onClick={() => deleteChallenge(challenge.id)}
                      >
                        حذف
                      </button>
                    </div>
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

/* ---------------- إدارة الشارات ---------------- */

function BadgesSection({
  badges,
  setBadges,
}: {
  badges: BadgeItem[];
  setBadges: Dispatch<SetStateAction<BadgeItem[]>>;
}) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [xp, setXp] = useState(50);

  const resetForm = () => {
    setName("");
    setDescription("");
    setXp(50);
    setEditingId(null);
    setShowForm(false);
  };

  const saveBadge = () => {
    if (!name.trim() || !description.trim() || xp < 0) return;

    if (editingId !== null) {
      setBadges((prev) =>
        prev.map((badge) =>
          badge.id === editingId
            ? {
                ...badge,
                name: name.trim(),
                description: description.trim(),
                xp,
              }
            : badge
        )
      );
    } else {
      setBadges((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: name.trim(),
          description: description.trim(),
          xp,
          active: true,
        },
      ]);
    }

    resetForm();
  };

  const editBadge = (badge: BadgeItem) => {
    setEditingId(badge.id);
    setName(badge.name);
    setDescription(badge.description);
    setXp(badge.xp);
    setShowForm(true);
  };

  const toggleBadge = (id: number) => {
    setBadges((prev) =>
      prev.map((badge) =>
        badge.id === id
          ? { ...badge, active: !badge.active }
          : badge
      )
    );
  };

  const deleteBadge = (id: number) => {
    if (!window.confirm("هل تريد حذف هذه الشارة؟")) return;

    setBadges((prev) => prev.filter((badge) => badge.id !== id));

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <>
      <div className={s.toolbar}>
        <button
          className={s.btn}
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              setShowForm(true);
            }
          }}
        >
          {showForm ? "إلغاء" : "إضافة شارة جديدة"}
        </button>
      </div>

      {showForm && (
        <div className={s.form}>
          <label className={s.field}>
            اسم الشارة
            <input
              className={s.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: مبرمج مبتدئ"
            />
          </label>

          <label className={s.field}>
            وصف الشارة
            <input
              className={s.input}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="وصف مختصر للشارة"
            />
          </label>

          <label className={s.field}>
            مكافأة XP
            <input
              type="number"
              min="0"
              className={s.input}
              value={xp}
              onChange={(e) => setXp(Number(e.target.value))}
            />
          </label>

          <div className={s.actions}>
            <button
              className={s.btn}
              onClick={saveBadge}
              disabled={!name.trim() || !description.trim() || xp < 0}
            >
              {editingId !== null ? "حفظ التعديلات" : "إضافة الشارة"}
            </button>

            <button
              className={cx(s.btn, s.btnGhost)}
              onClick={resetForm}
            >
              إلغاء
            </button>
          </div>
        </div>
      )}

      <div className={s.panel}>
        <div className={s.stats}>
          <div className={s.stat}>
            <div className={s.statNum}>{badges.length}</div>
            <div className={s.statLbl}>إجمالي الشارات</div>
          </div>

          <div className={s.stat}>
            <div className={s.statNum}>
              {badges.filter((b) => b.active).length}
            </div>
            <div className={s.statLbl}>شارات مفعّلة</div>
          </div>

          <div className={s.stat}>
            <div className={s.statNum}>
              {badges.filter((b) => !b.active).length}
            </div>
            <div className={s.statLbl}>شارات متوقفة</div>
          </div>
        </div>

        <h2 className={s.h2}>قائمة الشارات</h2>

        {badges.length === 0 ? (
          <div className={s.empty}>لا توجد شارات حالياً.</div>
        ) : (
          <div className={s.scroll}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>اسم الشارة</th>
                  <th>الوصف</th>
                  <th>المكافأة</th>
                  <th>الحالة</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {badges.map((badge) => (
                  <tr key={badge.id}>
                    <td>
                      <strong>{badge.name}</strong>
                    </td>
                    <td>{badge.description}</td>
                    <td>{badge.xp} XP</td>
                    <td>
                      <span
                        className={cx(
                          s.chip,
                          badge.active ? s.ok : s.wait
                        )}
                      >
                        {badge.active ? "مفعّلة" : "متوقفة"}
                      </span>
                    </td>
                    <td>
                      <div className={s.actions}>
                        <button
                          className={cx(s.btn, s.btnGhost, s.btnSmall)}
                          onClick={() => editBadge(badge)}
                        >
                          تعديل
                        </button>

                        <button
                          className={cx(s.btn, s.btnGhost, s.btnSmall)}
                          onClick={() => toggleBadge(badge.id)}
                        >
                          {badge.active ? "إيقاف" : "تفعيل"}
                        </button>

                        <button
                          className={cx(s.btn, s.btnDanger, s.btnSmall)}
                          onClick={() => deleteBadge(badge.id)}
                        >
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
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
          className={cx(s.statusCard, f === "all" && s.statusOn)}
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
                    className={cx(s.chip, s[tone[l.level]])}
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

  const [badges, setBadges] = useState<BadgeItem[]>([
    {
      id: 1,
      name: "بداية الرحلة",
      description: "إكمال أول درس تعليمي.",
      xp: 50,
      active: true,
    },
    {
      id: 2,
      name: "المبرمج النشيط",
      description: "حل 10 تحديات برمجية.",
      xp: 100,
      active: true,
    },
    {
      id: 3,
      name: "خبير التحديات",
      description: "الحصول على 20 إجابة صحيحة.",
      xp: 200,
      active: false,
    },
  ]);

  const failing = SUBMISSIONS.filter((x) =>
    ["WA", "TLE", "RE", "CE"].includes(x.status)
  ).length;

  const current =
    SECTIONS.find((x) => x.id === section) ?? SECTIONS[0];

  const leads: Record<string, string> = {
    overview: "ملخص سريع لحالة المنصة.",
    users:
      "غيّر أدوار المستخدمين وابحث عنهم، واحظرهم أو ألغِ حظرهم، أو احذفهم.",
    content:
      "انشر الدورات واطّلع على وحداتها ودروسها، وأضف وعدّل التحديات البرمجية المرتبطة بالدروس.",
    badges:
      "إدارة شارات الإنجاز ومكافآت XP وتفعيلها وإيقافها.",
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

        {section === "badges" && (
          <BadgesSection
            badges={badges}
            setBadges={setBadges}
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