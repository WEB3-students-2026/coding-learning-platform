"use client";

// عرض الملف الشخصي: المعلومات الشخصية، التقدم والإنجازات، الدورات والشهادات.
// كل النصوص تُعرض كنص عادي عبر React دون أي HTML خام، فلا ثغرة XSS.

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Award, BadgeCheck, BookOpen, CalendarDays, Flame, GraduationCap, Mail, Pencil, Sparkles, Trophy, UserRound, X, Zap } from "lucide-react";
import { loadProfile, saveProfile } from "@/lib/profile/profile-client";
import type { StudentProfile } from "@/lib/profile/profile-types";
import { clampPercent, safeCount, validateProfileForm, type ProfileFormErrors } from "@/lib/profile/profile-validation";
import { useLearningProgress } from "../progress-provider";

// لوحة ألوان مدار المعتمدة في واجهات الطالبة.
const C = { ink: "#28332B", primary: "#53634C", sage: "#879477", sand: "#B8B99A", cream: "#E1D8BC", bg: "#F7F1E5", card: "#FFFFFF" };

function SectionTitle({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold" style={{ color: C.ink }}>
      <span aria-hidden="true" style={{ color: C.primary }}>{icon}</span>
      {children}
    </h2>
  );
}

export function ProfileView() {
  // نقاط XP والستريك من نفس مصدر الشريط العلوي حتى لا تظهر قيمتان مختلفتان في الصفحة نفسها.
  const { progress } = useLearningProgress();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [errors, setErrors] = useState<ProfileFormErrors>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    loadProfile().then((data) => { if (active) setProfile(data); });
    return () => { active = false; };
  }, []);

  useEffect(() => { if (editing) nameInputRef.current?.focus(); }, [editing]);

  if (!profile) {
    return <p role="status" className="py-10 text-center font-bold" style={{ color: C.primary }}>جارٍ تحميل الملف الشخصي...</p>;
  }

  const completedCourses = profile.enrolledCourses.filter((course) => course.completed);

  function openEditor() {
    setFullName(profile!.fullName);
    setBio(profile!.bio);
    setErrors({});
    setNotice(null);
    setEditing(true);
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    if (submitting) return;
    const values = { fullName: fullName.trim(), bio: bio.trim() };
    const nextErrors = validateProfileForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitting(true);
    const result = await saveProfile(values);
    setSubmitting(false);
    if (result.ok) {
      setProfile((current) => (current ? { ...current, ...values } : current));
      setEditing(false);
      setNotice("تم حفظ تعديلات الملف الشخصي.");
    } else {
      // قبل ربط الخادم تظهر رسالة عامة، ولا تُحفظ بيانات حساسة في المتصفح.
      setNotice(result.message);
    }
  }

  const stats = [
    { icon: <Zap size={22} />, label: "مجموع نقاط XP", value: safeCount(progress.xp).toLocaleString("ar-EG") },
    { icon: <Flame size={22} />, label: "أيام الستريك", value: `${safeCount(progress.streak)} يوم` },
    { icon: <Sparkles size={22} />, label: "مستوى الطالب", value: `المستوى ${safeCount(profile.level)}` },
    { icon: <BadgeCheck size={22} />, label: "شارات محققة", value: `${profile.badges.filter((b) => b.earned).length} من ${profile.badges.length}` },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6" style={{ color: C.ink }}>
      {notice ? (
        <p role="status" aria-live="polite" className="rounded-2xl border px-4 py-3 font-bold" style={{ borderColor: C.sand, backgroundColor: C.bg }}>
          {notice}
        </p>
      ) : null}

      {/* المعلومات الشخصية */}
      <section aria-labelledby="profile-personal" className="rounded-3xl border p-6 shadow-sm sm:p-8" style={{ borderColor: C.cream, backgroundColor: C.card }}>
        <div className="flex flex-wrap items-start gap-5">
          <div aria-hidden="true" className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full text-4xl font-extrabold text-white" style={{ backgroundColor: C.primary }}>
            {profile.avatarInitials || <UserRound size={44} aria-hidden="true" />}
          </div>
          <div className="min-w-56 flex-1">
            <h2 id="profile-personal" className="text-3xl font-extrabold">{profile.fullName || "أكمل ملفك الشخصي"}</h2>
            <p dir="ltr" className="mt-1 text-left font-bold" style={{ color: C.primary }}>{profile.username ? `@${profile.username}` : "اسم المستخدم غير مضاف بعد"}</p>
            <p className="mt-2 flex items-center gap-2">
              <Mail size={17} aria-hidden="true" style={{ color: C.primary }} />
              <span dir={profile.email ? "ltr" : undefined}>{profile.email || "البريد الإلكتروني غير مضاف بعد"}</span>
            </p>
            <p className="mt-3 max-w-2xl leading-8">{profile.bio || "لا توجد نبذة تعريفية بعد، أضف نبذة قصيرة عنك من زر التعديل."}</p>
          </div>
          <button type="button" onClick={openEditor} className="flex min-h-11 items-center gap-2 rounded-full px-5 font-extrabold text-white focus-visible:outline-3" style={{ backgroundColor: C.primary }}>
            <Pencil size={17} aria-hidden="true" /> تعديل الملف الشخصي
          </button>
        </div>

        {editing ? (
          <form onSubmit={handleSave} noValidate className="mt-6 space-y-4 rounded-2xl border p-5" style={{ borderColor: C.cream, backgroundColor: C.bg }}>
            <div>
              <label htmlFor="profile-name" className="mb-1 block font-extrabold">اسم الطالب</label>
              <input
                id="profile-name" ref={nameInputRef} value={fullName} maxLength={60} autoComplete="name"
                onChange={(event) => setFullName(event.target.value)}
                aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? "profile-name-error" : undefined}
                className="min-h-11 w-full rounded-xl border bg-white px-3 focus-visible:outline-3" style={{ borderColor: C.sage }}
              />
              {errors.fullName ? <p id="profile-name-error" role="alert" className="mt-1 font-bold text-red-800">{errors.fullName}</p> : null}
            </div>
            <div>
              <label htmlFor="profile-bio" className="mb-1 block font-extrabold">النبذة التعريفية</label>
              <textarea
                id="profile-bio" value={bio} maxLength={280} rows={3}
                onChange={(event) => setBio(event.target.value)}
                aria-invalid={Boolean(errors.bio)} aria-describedby={errors.bio ? "profile-bio-error" : "profile-bio-count"}
                className="w-full rounded-xl border bg-white px-3 py-2 focus-visible:outline-3" style={{ borderColor: C.sage }}
              />
              <p id="profile-bio-count" className="mt-1 text-sm">{bio.length} / 280 حرفاً</p>
              {errors.bio ? <p id="profile-bio-error" role="alert" className="mt-1 font-bold text-red-800">{errors.bio}</p> : null}
            </div>
            <p className="text-sm leading-7">اسم المستخدم والبريد الإلكتروني لا يُعدَّلان من هنا حمايةً للحساب، ويغيّرهما الخادم بعد التحقق من الهوية.</p>
            <div className="flex flex-wrap gap-3">
              <button type="submit" disabled={submitting} className="min-h-11 rounded-full px-6 font-extrabold text-white disabled:opacity-60 focus-visible:outline-3" style={{ backgroundColor: C.primary }}>
                {submitting ? "جارٍ الحفظ..." : "حفظ التعديلات"}
              </button>
              <button type="button" onClick={() => setEditing(false)} className="flex min-h-11 items-center gap-2 rounded-full border px-5 font-extrabold focus-visible:outline-3" style={{ borderColor: C.sage }}>
                <X size={16} aria-hidden="true" /> إلغاء
              </button>
            </div>
          </form>
        ) : null}
      </section>

      {/* التقدم والإنجازات */}
      <section aria-labelledby="profile-progress" className="rounded-3xl border p-6 shadow-sm sm:p-8" style={{ borderColor: C.cream, backgroundColor: C.card }}>
        <SectionTitle icon={<Trophy size={24} />}><span id="profile-progress">التقدم والإنجازات</span></SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border p-4 text-center" style={{ borderColor: C.cream, backgroundColor: C.bg }}>
              <div aria-hidden="true" className="mb-2 flex justify-center" style={{ color: C.primary }}>{stat.icon}</div>
              <p className="text-2xl font-extrabold">{stat.value}</p>
              <p className="mt-1 font-bold">{stat.label}</p>
            </div>
          ))}
        </div>

        <h3 className="mb-3 mt-7 text-lg font-extrabold">الشارات</h3>
        {profile.badges.length ? (<ul className="grid gap-3 sm:grid-cols-2">
          {profile.badges.map((badge) => (
            <li key={badge.id} className="flex gap-3 rounded-2xl border p-4" style={{ borderColor: C.cream, opacity: badge.earned ? 1 : 0.62 }}>
              <Award size={26} aria-hidden="true" style={{ color: badge.earned ? C.primary : C.sage }} />
              <div>
                <p className="font-extrabold">{badge.title} {badge.earned ? <span className="text-sm">(محققة)</span> : <span className="text-sm">(لم تتحقق بعد)</span>}</p>
                <p className="leading-7">{badge.description}</p>
              </div>
            </li>
          ))}
        </ul>) : <p>لا توجد شارات بعد، أكمل دروسك واختباراتك لتحصل على أول شارة.</p>}

        <h3 className="mb-3 mt-7 text-lg font-extrabold">الإنجازات المحققة</h3>
        {profile.achievements.length ? (<ul className="space-y-3">
          {profile.achievements.map((item) => (
            <li key={item.id} className="flex flex-wrap items-start justify-between gap-2 rounded-2xl border p-4" style={{ borderColor: C.cream }}>
              <div>
                <p className="font-extrabold">{item.title}</p>
                <p className="leading-7">{item.description}</p>
              </div>
              <span className="flex items-center gap-1 font-bold" style={{ color: C.primary }}>
                <CalendarDays size={16} aria-hidden="true" /> {item.dateLabel}
              </span>
            </li>
          ))}
        </ul>) : <p>لا توجد إنجازات بعد، وستظهر هنا عند تحقيقها.</p>}
      </section>

      {/* الدورات والشهادات */}
      <section aria-labelledby="profile-courses" className="rounded-3xl border p-6 shadow-sm sm:p-8" style={{ borderColor: C.cream, backgroundColor: C.card }}>
        <SectionTitle icon={<BookOpen size={24} />}><span id="profile-courses">الدورات</span></SectionTitle>

        <h3 className="mb-3 text-lg font-extrabold">الدورات الملتحق بها</h3>
        {profile.enrolledCourses.length ? (
          <ul className="space-y-4">
            {profile.enrolledCourses.map((course) => {
              const percent = clampPercent(course.progressPercent);
              return (
                <li key={course.id} className="rounded-2xl border p-4" style={{ borderColor: C.cream }}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <p className="font-extrabold">{course.title}</p>
                    <p className="font-bold" style={{ color: C.primary }}>{course.category} · {percent}%</p>
                  </div>
                  <div role="progressbar" aria-label={`نسبة التقدم في ${course.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} className="mt-3 h-3 overflow-hidden rounded-full" style={{ backgroundColor: C.cream }}>
                    <div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: C.primary }} />
                  </div>
                </li>
              );
            })}
          </ul>
        ) : <p>لا توجد دورات ملتحق بها حالياً.</p>}

        <h3 className="mb-3 mt-7 text-lg font-extrabold">الدورات المكتملة</h3>
        {completedCourses.length ? (
          <ul className="grid gap-3 sm:grid-cols-2">
            {completedCourses.map((course) => (
              <li key={course.id} className="flex items-center gap-3 rounded-2xl border p-4" style={{ borderColor: C.cream, backgroundColor: C.bg }}>
                <BadgeCheck size={24} aria-hidden="true" style={{ color: C.primary }} />
                <div>
                  <p className="font-extrabold">{course.title}</p>
                  <p>{course.category} · مكتملة {clampPercent(course.progressPercent)}%</p>
                </div>
              </li>
            ))}
          </ul>
        ) : <p>لم تُكمل أي دورة بعد.</p>}

        <h3 className="mb-3 mt-7 flex items-center gap-2 text-lg font-extrabold">
          <GraduationCap size={22} aria-hidden="true" style={{ color: C.primary }} /> الشهادات
        </h3>
        {profile.certificates.length ? (
          <ul className="grid gap-3 sm:grid-cols-2">
            {profile.certificates.map((certificate) => (
              <li key={certificate.id} className="rounded-2xl border p-4" style={{ borderColor: C.sand, backgroundColor: C.bg }}>
                <p className="font-extrabold">{certificate.title}</p>
                <p className="mt-1">{certificate.issuer} · {certificate.dateLabel}</p>
              </li>
            ))}
          </ul>
        ) : <p>لا توجد شهادات بعد.</p>}

        <p className="mt-6 flex items-center gap-2 text-sm font-bold" style={{ color: C.primary }}>
          <UserRound size={16} aria-hidden="true" /> تظهر بيانات حسابك لك فقط بعد تسجيل الدخول.
        </p>
      </section>
    </div>
  );
}
