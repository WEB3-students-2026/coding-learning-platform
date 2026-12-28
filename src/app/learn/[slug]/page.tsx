"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Circle } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { CodeChallenge } from "@/components/code-challenge";
import { useLearningProgress } from "@/components/progress-provider";
import { findLesson } from "@/lib/curriculum";

type Reply = { id: number; author: string; date: string; text: string };
type Question = { id: number; author: string; date: string; title: string; votes: number; bestId: number | null; replies: Reply[] };

export default function LessonPage() {
  const { slug } = useParams<{ slug: string }>();
  const record = findLesson(slug);
  const { progress, completeLesson } = useLearningProgress();

  const [title, setTitle] = useState("");
  const [replyText, setReplyText] = useState("");
  const [questions, setQuestions] = useState<Question[]>([
    { id: 1, author: "سارة", date: "2026-12-27", title: "سؤال تجريبي", votes: 1, bestId: 10, replies: [{ id: 10, author: "نور", date: "2026-12-27", text: "إجابة مقبولة" }] },
  ]);

  if (!record) return <AppShell active="courses" title="الدرس غير موجود"><div className="empty-state"><Link className="button-primary" href="/courses">العودة</Link></div></AppShell>;

  const { course, lesson } = record;
  const completed = progress.completedLessons.includes(lesson.slug);
  const idx = course.lessons.findIndex((l) => l.slug === lesson.slug);
  const prev = idx > 0 ? course.lessons[idx - 1] : null;
  const next = idx < course.lessons.length - 1 ? course.lessons[idx + 1] : null;

  const addQuestion = () => {
    if (!title.trim()) return;
    setQuestions([{ id: Date.now(), author: "طالب", date: "2026-12-28", title: title.trim(), votes: 0, bestId: null, replies: [] }, ...questions]);
    setTitle("");
  };

  const addReply = (qId: number) => {
    if (!replyText.trim()) return;
    setQuestions(questions.map((q) => (q.id === qId ? { ...q, replies: [...q.replies, { id: Date.now(), author: "طالب", date: "2026-12-28", text: replyText.trim() }] } : q)));
    setReplyText("");
  };

  return (
    <AppShell active="courses" title={lesson.title}>
      <div dir="rtl" className="lesson-page space-y-5">
        <article className="lesson-card space-y-4">
          <h1>{lesson.title}</h1>
          <p>{lesson.summary}</p>
          <div style={{ background: "#F7F1E5", border: "1px solid #BBB99A", padding: 12, borderRadius: 10 }}>
            فيديو الدرس (إن وُجد) • مرفقات الدرس (PDF)
          </div>

          <CodeChallenge lesson={lesson} onComplete={() => completeLesson(lesson.slug, lesson.xp)} />

          <div className="lesson-completion">
            <div className="completion-copy">
              {completed ? <><Check size={17} /><span><strong>أُضيف هذا الدرس إلى تقدمك</strong></span></> : <><Circle size={17} /><span><strong>أنهيت قراءة الدرس؟</strong><small>+{lesson.xp} XP</small></span></>}
            </div>
            {completed ? (
              <Link className="button-primary" href={next ? `/learn/${next.slug}` : `/quiz?course=${course.slug}`}>
                {next ? "الدرس التالي" : "اختبر المسار"} <ArrowLeft />
              </Link>
            ) : lesson.kind === "challenge" && lesson.tests ? (
              <span className="completion-hint">اجتز جميع الاختبارات أولًا</span>
            ) : (
              <button className="button-primary" onClick={() => completeLesson(lesson.slug, lesson.xp)} type="button">إكمال الدرس <Check /></button>
            )}
          </div>

          <div className="lesson-neighbors">
            {prev ? <Link href={`/learn/${prev.slug}`}><ArrowRight size={15} /><strong>{prev.title}</strong></Link> : <span />}
            {next && <Link className="next-neighbor" href={`/learn/${next.slug}`}><strong>{next.title}</strong><ArrowLeft size={15} /></Link>}
          </div>

          <section style={{ background: "#FFFFFF", border: "1px solid #BBB99A", padding: 14, borderRadius: 12, color: "#28332B" }}>
            <h3>النقاشات</h3>
            <div className="flex gap-2 my-2">
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="اكتب سؤالًا..." style={{ flex: 1, padding: 8, border: "1px solid #BBB99A", borderRadius: 8 }} />
              <button onClick={addQuestion} type="button" style={{ background: "#53634C", color: "#F7F1E5", padding: "8px 14px", borderRadius: 8 }}>إضافة</button>
            </div>
            {questions.map((q) => (
              <div key={q.id} style={{ background: "#F7F1E5", border: "1px solid #BBB99A", padding: 10, borderRadius: 8, marginTop: 8 }}>
                <div className="flex justify-between">
                  <strong>{q.title}</strong>
                  <small>{q.author} • {q.date}</small>
                </div>
                <div className="flex gap-2 mt-1">
                  <button onClick={() => setQuestions(questions.map((x) => (x.id === q.id ? { ...x, votes: x.votes + 1 } : x)))} type="button">▲ {q.votes}</button>
                </div>
                {q.replies.map((r) => (
                  <div key={r.id} style={{ background: q.bestId === r.id ? "#E1D8BC" : "#FFFFFF", padding: 6, borderRadius: 6, marginTop: 6 }}>
                    <span>{r.author}: {r.text}</span>
                    <button onClick={() => setQuestions(questions.map((x) => (x.id === q.id ? { ...x, bestId: r.id } : x)))} type="button" style={{ marginRight: 8, color: "#53634C" }}>
                      {q.bestId === r.id ? "✓ أفضل إجابة" : "قبول"}
                    </button>
                  </div>
                ))}
                <div className="flex gap-2 mt-2">
                  <input value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="رد..." style={{ flex: 1, padding: 6, border: "1px solid #BBB99A", borderRadius: 6 }} />
                  <button onClick={() => addReply(q.id)} type="button" style={{ background: "#879477", color: "#F7F1E5", padding: "6px 10px", borderRadius: 6 }}>رد</button>
                </div>
              </div>
            ))}
          </section>
        </article>
      </div>
    </AppShell>
  );
}