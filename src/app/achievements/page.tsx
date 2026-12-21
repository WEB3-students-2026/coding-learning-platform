"use client";

import { useState } from "react";

type Badge = {
  id: number;
  name: string;
  description: string;
  icon: string;
  category: string;
  earned: boolean;
  progress: number;
  requirement: string;
};

const badges: Badge[] = [
  {
    id: 1,
    name: "البداية الأولى",
    description: "أكمل أول درس لك في منصة مدار.",
    icon: "🌱",
    category: "learning",
    earned: true,
    progress: 100,
    requirement: "إكمال درس واحد",
  },
  {
    id: 2,
    name: "المتعلم النشيط",
    description: "حافظ على نشاطك في التعلم لمدة 7 أيام.",
    icon: "🔥",
    category: "activity",
    earned: true,
    progress: 100,
    requirement: "7 أيام متتالية",
  },
  {
    id: 3,
    name: "صائد التحديات",
    description: "اجتز أول تحدٍ برمجي بنجاح.",
    icon: "🎯",
    category: "challenge",
    earned: true,
    progress: 100,
    requirement: "اجتياز تحدٍ واحد",
  },
  {
    id: 4,
    name: "عاشق المعرفة",
    description: "أكمل 15 درساً تعليمياً.",
    icon: "📚",
    category: "learning",
    earned: true,
    progress: 100,
    requirement: "إكمال 15 درساً",
  },
  {
    id: 5,
    name: "المثابر",
    description: "حافظ على سلسلة تعلم لمدة 30 يوماً.",
    icon: "🏆",
    category: "activity",
    earned: false,
    progress: 40,
    requirement: "30 يوماً متتالياً",
  },
  {
    id: 6,
    name: "خبير البرمجة",
    description: "اجمع 5000 نقطة خبرة.",
    icon: "💻",
    category: "points",
    earned: false,
    progress: 25,
    requirement: "5000 XP",
  },
  {
    id: 7,
    name: "بطل التحديات",
    description: "اجتز 20 تحدياً برمجياً.",
    icon: "⭐",
    category: "challenge",
    earned: false,
    progress: 60,
    requirement: "20 تحدياً",
  },
  {
    id: 8,
    name: "المبرمج المحترف",
    description: "أكمل 50 درساً تعليمياً.",
    icon: "🎓",
    category: "learning",
    earned: false,
    progress: 36,
    requirement: "50 درساً",
  },
];

export default function AchievementsPage() {
  const [filter, setFilter] = useState("all");

  const earnedCount = badges.filter((b) => b.earned).length;

  const filteredBadges = badges.filter((badge) => {
    if (filter === "earned") return badge.earned;
    if (filter === "locked") return !badge.earned;
    return true;
  });

  return (
    <main className="achievements-page" dir="rtl">

      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <div>
            <div className="brand">مدار <span>●</span></div>
            <p>منصة تعلم البرمجة باللغة العربية</p>
          </div>

          <div className="header-label">
            مساحة إنجازاتك
          </div>
        </div>
      </header>

      <div className="container">

        {/* Introduction */}
        <section className="welcome-section">
          <div>
            <span className="small-title">رحلتك التعليمية</span>
            <h1>إنجازاتي 🏆</h1>
            <p>
              كل خطوة تخطوها في تعلم البرمجة هي إنجاز جديد.
              استمر بالتعلم واجمع الشارات وحقق أهدافك!
            </p>
          </div>

          <div className="welcome-icon">🏅</div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div>
              <h2>1250</h2>
              <p>نقاط الخبرة XP</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🏅</div>
            <div>
              <h2>{earnedCount}</h2>
              <p>الشارات المكتسبة</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🔥</div>
            <div>
              <h2>7</h2>
              <p>أيام النشاط المتتالية</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div>
              <h2>18</h2>
              <p>الدروس المكتملة</p>
            </div>
          </div>

        </section>

        {/* Progress */}
        <section className="progress-section">
          <div className="progress-heading">
            <div>
              <h2>تقدمك في الإنجازات</h2>
              <p>واصل التعلم لفتح المزيد من الشارات</p>
            </div>

            <strong>{earnedCount} / {badges.length}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${(earnedCount / badges.length) * 100}%`,
              }}
            />
          </div>

          <p className="progress-note">
            لقد حققت {Math.round((earnedCount / badges.length) * 100)}%
            من إجمالي الشارات المتاحة.
          </p>
        </section>

        {/* Badges */}
        <section className="badges-section">

          <div className="section-heading">
            <div>
              <span className="small-title">مكافآتك</span>
              <h2>مجموعة الشارات</h2>
            </div>

            <span className="badge-counter">
              {earnedCount} شارات مكتسبة
            </span>
          </div>

          {/* Filters */}
          <div className="filters">

            <button
              className={filter === "all" ? "filter active" : "filter"}
              onClick={() => setFilter("all")}
            >
              جميع الشارات
            </button>

            <button
              className={filter === "earned" ? "filter active" : "filter"}
              onClick={() => setFilter("earned")}
            >
              المكتسبة
            </button>

            <button
              className={filter === "locked" ? "filter active" : "filter"}
              onClick={() => setFilter("locked")}
            >
              المقفلة
            </button>

          </div>

          {/* Badge Cards */}
          <div className="badges-grid">

            {filteredBadges.map((badge) => (

              <article
                key={badge.id}
                className={`badge-card ${!badge.earned ? "locked-card" : ""}`}
              >

                <div className="badge-top">
                  <span className="badge-number">
                    #{String(badge.id).padStart(2, "0")}
                  </span>

                  <span className={badge.earned ? "status earned" : "status locked"}>
                    {badge.earned ? "✓ مكتسبة" : "🔒 مقفلة"}
                  </span>
                </div>

                <div className="badge-icon">
                  {badge.icon}
                </div>

                <h3>{badge.name}</h3>

                <p className="badge-description">
                  {badge.description}
                </p>

                <div className="badge-requirement">
                  <span>شرط الإنجاز</span>
                  <strong>{badge.requirement}</strong>
                </div>

                {!badge.earned && (
                  <div className="badge-progress">

                    <div className="badge-progress-info">
                      <span>التقدم</span>
                      <strong>{badge.progress}%</strong>
                    </div>

                    <div className="progress-track small">
                      <div
                        className="progress-fill"
                        style={{ width: `${badge.progress}%` }}
                      />
                    </div>

                  </div>
                )}

              </article>

            ))}

          </div>

          {filteredBadges.length === 0 && (
            <div className="empty-state">
              لا توجد شارات في هذا القسم حالياً.
            </div>
          )}

        </section>

      </div>

      {/* Footer */}
      <footer className="footer">
        <p>مدار © منصة تعلم البرمجة باللغة العربية</p>
        <span>تعلم • تطور • أنجز</span>
      </footer>

      <style jsx>{`

        .achievements-page {
          min-height: 100vh;
          background: #F7F1E5;
          color: #28332B;
          font-family: Arial, Tahoma, sans-serif;
        }

        .page-header {
          background: #28332B;
          color: #F7F1E5;
          padding: 20px 7%;
        }

        .header-content {
          max-width: 1200px;
          margin: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .brand {
          font-size: 27px;
          font-weight: bold;
        }

        .brand span {
          color: #879477;
        }

        .header-content p {
          font-size: 12px;
          color: #B8B99A;
          margin-top: 5px;
        }

        .header-label {
          background: #53634C;
          padding: 10px 18px;
          border-radius: 25px;
          font-size: 13px;
        }

        .container {
          max-width: 1200px;
          width: 90%;
          margin: auto;
        }

        .welcome-section {
          margin: 45px 0 30px;
          background: #E1D8BC;
          border-radius: 22px;
          padding: 35px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .small-title {
          color: #53634C;
          font-size: 13px;
          font-weight: bold;
        }

        .welcome-section h1 {
          font-size: 32px;
          margin: 12px 0;
        }

        .welcome-section p {
          color: #53634C;
          line-height: 1.9;
          font-size: 15px;
        }

        .welcome-icon {
          font-size: 75px;
          background: #B8B99A;
          width: 115px;
          height: 115px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 35px;
        }

        .stat-card {
          background: white;
          border: 1px solid #E1D8BC;
          border-radius: 18px;
          padding: 22px 15px;
          display: flex;
          align-items: center;
          gap: 15px;
          transition: 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-5px);
        }

        .stat-icon {
          background: #F7F1E5;
          width: 52px;
          height: 52px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 25px;
          flex-shrink: 0;
        }

        .stat-card h2 {
          color: #53634C;
          font-size: 24px;
          margin-bottom: 5px;
        }

        .stat-card p {
          color: #777;
          font-size: 12px;
        }

        .progress-section {
          background: white;
          padding: 28px;
          border-radius: 20px;
          border: 1px solid #E1D8BC;
          margin-bottom: 45px;
        }

        .progress-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 22px;
        }

        .progress-heading h2 {
          font-size: 20px;
          margin-bottom: 8px;
        }

        .progress-heading p,
        .progress-note {
          color: #777;
          font-size: 13px;
        }

        .progress-heading strong {
          color: #53634C;
          font-size: 20px;
        }

        .progress-track {
          background: #E1D8BC;
          height: 12px;
          border-radius: 20px;
          overflow: hidden;
        }

        .progress-fill {
          background: #53634C;
          height: 100%;
          border-radius: 20px;
          transition: width 0.4s;
        }

        .progress-note {
          margin-top: 12px;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 22px;
        }

        .section-heading h2 {
          font-size: 25px;
          margin-top: 8px;
        }

        .badge-counter {
          background: #E1D8BC;
          padding: 10px 18px;
          border-radius: 25px;
          font-size: 13px;
          color: #28332B;
        }

        .filters {
          display: flex;
          gap: 10px;
          margin-bottom: 25px;
          flex-wrap: wrap;
        }

        .filter {
          border: 1px solid #B8B99A;
          background: transparent;
          color: #28332B;
          padding: 11px 23px;
          border-radius: 25px;
          cursor: pointer;
          font-size: 14px;
          transition: 0.3s;
        }

        .filter:hover,
        .filter.active {
          background: #53634C;
          color: white;
          border-color: #53634C;
        }

        .badges-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 55px;
        }

        .badge-card {
          background: white;
          border: 1px solid #E1D8BC;
          border-radius: 20px;
          padding: 20px;
          transition: 0.3s;
        }

        .badge-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(40,51,43,0.09);
        }

        .badge-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .badge-number {
          color: #879477;
          font-size: 12px;
          font-weight: bold;
        }

        .status {
          font-size: 11px;
          padding: 6px 10px;
          border-radius: 20px;
        }

        .status.earned {
          background: #E1D8BC;
          color: #53634C;
        }

        .status.locked {
          background: #F0EEE8;
          color: #777;
        }

        .badge-icon {
          width: 85px;
          height: 85px;
          margin: 25px auto 18px;
          border-radius: 50%;
          background: #F7F1E5;
          border: 2px solid #B8B99A;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 40px;
        }

        .badge-card h3 {
          text-align: center;
          font-size: 17px;
          margin-bottom: 10px;
        }

        .badge-description {
          text-align: center;
          color: #777;
          font-size: 13px;
          line-height: 1.8;
          min-height: 48px;
        }

        .badge-requirement {
          border-top: 1px solid #E1D8BC;
          margin-top: 18px;
          padding-top: 15px;
          display: flex;
          justify-content: space-between;
          gap: 5px;
          font-size: 11px;
        }

        .badge-requirement span {
          color: #777;
        }

        .badge-requirement strong {
          color: #53634C;
        }

        .locked-card {
          opacity: 0.78;
        }

        .locked-card .badge-icon {
          filter: grayscale(100%);
        }

        .badge-progress {
          margin-top: 17px;
        }

        .badge-progress-info {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          margin-bottom: 8px;
          color: #777;
        }

        .badge-progress-info strong {
          color: #53634C;
        }

        .progress-track.small {
          height: 7px;
        }

        .empty-state {
          padding: 40px;
          text-align: center;
          color: #53634C;
          background: white;
          border-radius: 15px;
        }

        .footer {
          background: #28332B;
          color: #F7F1E5;
          text-align: center;
          padding: 25px;
          font-size: 13px;
          line-height: 2;
        }

        .footer span {
          color: #B8B99A;
        }

        @media (max-width: 950px) {
          .stats-grid,
          .badges-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 550px) {
          .welcome-section {
            padding: 22px;
          }

          .welcome-section h1 {
            font-size: 25px;
          }

          .welcome-icon {
            width: 70px;
            height: 70px;
            font-size: 40px;
          }

          .stats-grid {
            gap: 10px;
          }

          .stat-card {
            flex-direction: column;
            text-align: center;
          }

          .badges-grid {
            grid-template-columns: 1fr;
          }

          .section-heading {
            align-items: flex-start;
            gap: 10px;
            flex-direction: column;
          }

          .header-label {
            display: none;
          }
        }

      `}</style>

    </main>
  );
}