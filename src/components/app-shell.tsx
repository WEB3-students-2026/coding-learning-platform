"use client";

import Link from "next/link";
import {
  BookOpen,
  Code2,
  Compass,
  Flame,
  Home,
  Languages,
  Settings2,
  Trophy,
  UserRound,
  Zap,
} from "lucide-react";
import { useLearningProgress } from "./progress-provider";

const links = [
  { id: "home", href: "/", label: "الرئيسية", icon: Home },
  { id: "courses", href: "/courses", label: "مسارات التعلّم", icon: BookOpen },
  { id: "languages", href: "/languages", label: "اللغات", icon: Languages },
  { id: "practice", href: "/practice", label: "التدريب العملي", icon: Code2 },
  { id: "quiz", href: "/quiz", label: "الاختبارات", icon: Compass },
  { id: "rewards", href: "/rewards", label: "الإنجازات والجوائز", icon: Trophy },
  // مدخل الملف الشخصي: معلومات الطالب وإنجازاته وتقدمه ودوراته وشهاداته.
  { id: "profile", href: "/profile", label: "الملف الشخصي", icon: UserRound },
] as const;

export type AppSection = (typeof links)[number]["id"];

type AppShellProps = {
  active: AppSection;
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function AppShell({ active, title, description, children }: AppShellProps) {
  const { progress } = useLearningProgress();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" href="/" aria-label="مدار، الصفحة الرئيسية">
          <span className="brand-mark">م</span>
          <span className="brand-name">مدار<span className="brand-caption">مساحة تعلّم البرمجة</span></span>
        </Link>
        <div className="nav-label">مساحة التعلّم</div>
        <nav className="nav-list" aria-label="التنقل الرئيسي">
          {links.map(({ id, href, label, icon: Icon }) => (
            <Link className={`nav-item${active === id ? " active" : ""}`} href={href} key={id}>
              <Icon />{label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="nav-label">إدارة المنصة</div>
          <nav className="nav-list">
            <Link className="nav-item" href="/admin"><Settings2 />لوحة الإدارة</Link>
          </nav>
          <div className="plan-note">
            <strong>تعلّم على إيقاعك</strong>
            <p>درس قصير كل يوم يبني عادة برمجية تدوم.</p>
            <Link href="/rewards">عرض إنجازاتي ←</Link>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>مساحة التعلّم</span><span>/</span><strong>{title}</strong></div>
          <div className="top-actions">
            <span className="xp-chip"><Zap size={14} fill="currentColor" />{progress.xp} XP</span>
            <span className="streak"><Flame size={16} fill="currentColor" /> {progress.streak} يوم</span>
            <span className="avatar" aria-label="الملف الشخصي">م</span>
          </div>
        </header>
        {(title || description) && <div className="page-heading"><div><h1>{title}</h1>{description && <p>{description}</p>}</div></div>}
        {children}
        <nav className="mobile-bottom-nav" aria-label="التنقل">
          {links.filter((link) => ["home", "courses", "practice", "rewards"].includes(link.id)).map(({ id, href, label, icon: Icon }) => (
            <Link className={active === id ? "active" : ""} href={href} key={id}><Icon /><span>{label === "الرئيسية" ? label : label.split(" ")[0]}</span></Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
