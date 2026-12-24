"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  CircleHelp,
  Languages,
  Layers3,
  Plus,
  Save,
  Settings2,
  Trash2,
  Image as ImageIcon,
  Power,
} from "lucide-react";

type AdminSettings = {
  siteName: string;
  tagline: string;
  logoUrl: string;
  currency: string;
};

type Plan = {
  id: number;
  name: string;
  price: number;
  description: string;
};

type ProgrammingLanguage = {
  id: number;
  name: string;
  enabled: boolean;
  coursesCount: number;
};

type ContentItem = {
  id: number;
  name: string;
  type: "course" | "questions";
  detail: string;
};

const tabs = [
  { id: "identity", label: "هوية الموقع", icon: Settings2 },
  { id: "plans", label: "الاشتراكات والأسعار", icon: Layers3 },
  { id: "languages", label: "لغات البرمجة", icon: Languages },
  { id: "content", label: "الدورات والأسئلة", icon: BookOpen },
] as const;

type TabId = (typeof tabs)[number]["id"];

const initialSettings: AdminSettings = {
  siteName: "مدار",
  tagline: "تعلّم البرمجة خطوة بخطوة",
  logoUrl: "",
  currency: "USD",
};

const initialPlans: Plan[] = [
  {
    id: 1,
    name: "المجاني",
    price: 0,
    description: "وصول إلى أساسيات التعلّم",
  },
  {
    id: 2,
    name: "المتعلّم",
    price: 9,
    description: "جميع المسارات والتمارين",
  },
];

const initialLanguages: ProgrammingLanguage[] = [
  { id: 1, name: "Python", enabled: true, coursesCount: 8 },
  { id: 2, name: "JavaScript", enabled: true, coursesCount: 6 },
  { id: 3, name: "HTML + CSS", enabled: true, coursesCount: 4 },
];

const initialContent: ContentItem[] = [
  {
    id: 1,
    name: "أساسيات HTML و CSS",
    type: "course",
    detail: "12 درسًا · 36 سؤالًا",
  },
  {
    id: 2,
    name: "مقدمة إلى Python",
    type: "course",
    detail: "10 دروس · 28 سؤالًا",
  },
  {
    id: 3,
    name: "أسئلة المراجعة",
    type: "questions",
    detail: "64 سؤالًا",
  },
];

const currencyLabels: Record<string, string> = {
  USD: "$",
  EUR: "€",
  TRY: "₺",
  SAR: "ر.س",
};

function migratePlans(value: unknown): Plan[] {
  if (!Array.isArray(value)) return initialPlans;

  return value.map((item, index) => {
    const old = item as Record<string, unknown>;
    const detail = String(old.detail ?? "");
    const priceMatch = detail.match(/(\d+(?:\.\d+)?)/);
    const description = detail
      .replace(/^\s*\d+(?:\.\d+)?\s*(?:\$|€|₺|ر\.س)?\s*شهريًا?\s*[·-]?\s*/i, "")
      .trim();

    return {
      id: Number(old.id) || index + 1,
      name: String(old.name ?? "خطة جديدة"),
      price:
        typeof old.price === "number"
          ? old.price
          : Number(priceMatch?.[1] ?? 0),
      description:
        typeof old.description === "string"
          ? old.description
          : description || detail,
    };
  });
}

function migrateLanguages(value: unknown): ProgrammingLanguage[] {
  if (!Array.isArray(value)) return initialLanguages;

  return value.map((item, index) => {
    const old = item as Record<string, unknown>;
    const detail = String(old.detail ?? "");

    return {
      id: Number(old.id) || index + 1,
      name: String(old.name ?? "لغة جديدة"),
      enabled:
        typeof old.enabled === "boolean"
          ? old.enabled
          : !detail.includes("غير نشطة"),
      coursesCount:
        typeof old.coursesCount === "number"
          ? old.coursesCount
          : Number(detail.match(/\d+/)?.[0] ?? 0),
    };
  });
}

function migrateContent(value: unknown): ContentItem[] {
  if (!Array.isArray(value)) return initialContent;

  return value.map((item, index) => {
    const old = item as Record<string, unknown>;
    const detail = String(old.detail ?? "");

    return {
      id: Number(old.id) || index + 1,
      name: String(old.name ?? "محتوى جديد"),
      type:
        old.type === "questions" || detail.includes("مكتبة أسئلة")
          ? "questions"
          : "course",
      detail,
    };
  });
}

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<TabId>("identity");
  const [settings, setSettings] = useState<AdminSettings>(initialSettings);
  const [plans, setPlans] = useState<Plan[]>(initialPlans);
  const [languages, setLanguages] =
    useState<ProgrammingLanguage[]>(initialLanguages);
  const [content, setContent] = useState<ContentItem[]>(initialContent);
  const [notice, setNotice] = useState(
    "المسودات تُحفظ في هذا المتصفح فقط.",
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedDraft = window.localStorage.getItem("madar-admin-draft");

      if (storedDraft) {
        const draft = JSON.parse(storedDraft) as {
          settings?: AdminSettings;
          plans?: unknown;
          languages?: unknown;
          content?: unknown;
        };

        if (draft.settings) {
          setSettings({ ...initialSettings, ...draft.settings });
        }

        if (draft.plans) setPlans(migratePlans(draft.plans));
        if (draft.languages) {
          setLanguages(migrateLanguages(draft.languages));
        }
        if (draft.content) setContent(migrateContent(draft.content));

        setNotice("تم استرجاع مسودتك المحلية.");
      }
    } catch {
      setNotice("تعذّر استرجاع المسودة القديمة.");
    } finally {
      setLoaded(true);
    }
  }, []);

  function markChanged() {
    setNotice("لديك تغييرات غير محفوظة.");
  }

  function updateSetting(key: keyof AdminSettings, value: string) {
    setSettings((current) => ({ ...current, [key]: value }));
    markChanged();
  }

  function updatePlan(
    id: number,
    key: "name" | "price" | "description",
    value: string | number,
  ) {
    setPlans((current) =>
      current.map((plan) =>
        plan.id === id ? { ...plan, [key]: value } : plan,
      ),
    );
    markChanged();
  }

  function addPlan() {
    setPlans((current) => [
      ...current,
      {
        id: Date.now(),
        name: "خطة جديدة",
        price: 0,
        description: "أضف وصف ومزايا الخطة",
      },
    ]);
    markChanged();
  }

  function deletePlan(id: number) {
    if (!window.confirm("هل أنت متأكد من حذف هذه الخطة؟")) return;
    setPlans((current) => current.filter((plan) => plan.id !== id));
    markChanged();
  }

  function updateLanguage(
    id: number,
    key: "name" | "coursesCount",
    value: string | number,
  ) {
    setLanguages((current) =>
      current.map((language) =>
        language.id === id ? { ...language, [key]: value } : language,
      ),
    );
    markChanged();
  }

  function toggleLanguage(id: number) {
    setLanguages((current) =>
      current.map((language) =>
        language.id === id
          ? { ...language, enabled: !language.enabled }
          : language,
      ),
    );
    markChanged();
  }

  function addLanguage() {
    setLanguages((current) => [
      ...current,
      {
        id: Date.now(),
        name: "لغة جديدة",
        enabled: false,
        coursesCount: 0,
      },
    ]);
    markChanged();
  }

  function deleteLanguage(id: number) {
    if (!window.confirm("هل أنت متأكد من حذف هذه اللغة؟")) return;
    setLanguages((current) =>
      current.filter((language) => language.id !== id),
    );
    markChanged();
  }

  function updateContent(
    id: number,
    key: "name" | "type" | "detail",
    value: string,
  ) {
    setContent((current) =>
      current.map((entry) =>
        entry.id === id ? { ...entry, [key]: value } : entry,
      ),
    );
    markChanged();
  }

  function addContent(type: ContentItem["type"]) {
    setContent((current) => [
      ...current,
      {
        id: Date.now(),
        name: type === "course" ? "دورة جديدة" : "مكتبة أسئلة جديدة",
        type,
        detail: type === "course" ? "أضف تفاصيل الدورة" : "أضف تفاصيل الأسئلة",
      },
    ]);
    markChanged();
  }

  function deleteContent(id: number) {
    if (!window.confirm("هل أنت متأكد من حذف هذا العنصر؟")) return;
    setContent((current) => current.filter((entry) => entry.id !== id));
    markChanged();
  }

  function saveDraft() {
    try {
      window.localStorage.setItem(
        "madar-admin-draft",
        JSON.stringify({ settings, plans, languages, content }),
      );
      setNotice("تم حفظ المسودة على هذا الجهاز بنجاح.");
    } catch {
      setNotice("تعذّر الحفظ. تحقق من مساحة التخزين في المتصفح.");
    }
  }

  const currencySymbol = currencyLabels[settings.currency] ?? settings.currency;

  if (!loaded) {
    return (
      <section className="admin-layout" id="settings">
        <div className="admin-content">
          <p>جارٍ تحميل إعدادات المنصة...</p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="admin-layout"
      id="settings"
      aria-label="إعدادات المنصة"
    >
      <nav className="admin-tabs" aria-label="أقسام الإدارة">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            className={`admin-tab${activeTab === id ? " active" : ""}`}
            key={id}
            onClick={() => setActiveTab(id)}
            type="button"
          >
            <Icon />
            {label}
          </button>
        ))}
      </nav>

      <div className="admin-content">
        {activeTab === "identity" && (
          <>
            <h2>هوية الموقع</h2>
            <p>إدارة اسم المنصة والوصف والشعار وعملة الأسعار.</p>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="site-name">اسم الموقع</label>
                <input
                  id="site-name"
                  value={settings.siteName}
                  onChange={(event) =>
                    updateSetting("siteName", event.target.value)
                  }
                />
              </div>

              <div className="field">
                <label htmlFor="site-currency">عملة الأسعار</label>
                <select
                  id="site-currency"
                  value={settings.currency}
                  onChange={(event) =>
                    updateSetting("currency", event.target.value)
                  }
                >
                  <option value="USD">دولار أمريكي · USD</option>
                  <option value="EUR">يورو · EUR</option>
                  <option value="TRY">ليرة تركية · TRY</option>
                  <option value="SAR">ريال سعودي · SAR</option>
                </select>
              </div>

              <div className="field full">
                <label htmlFor="site-tagline">الوصف القصير</label>
                <input
                  id="site-tagline"
                  value={settings.tagline}
                  onChange={(event) =>
                    updateSetting("tagline", event.target.value)
                  }
                />
              </div>

              <div className="field full">
                <label htmlFor="logo-url">رابط الشعار</label>
                <input
                  id="logo-url"
                  dir="ltr"
                  placeholder="/brand/logo.svg"
                  value={settings.logoUrl}
                  onChange={(event) =>
                    updateSetting("logoUrl", event.target.value)
                  }
                />
              </div>
            </div>

            <div className="admin-intro" style={{ marginTop: 18 }}>
              <ImageIcon />
              <div>
                <strong>معاينة الشعار</strong>
                <p>ستظهر هنا معاينة الشعار عند إدخال رابط صحيح للصورة.</p>
                {settings.logoUrl.trim() ? (
                  <img
                    src={settings.logoUrl}
                    alt="معاينة شعار الموقع"
                    style={{
                      maxWidth: 150,
                      maxHeight: 100,
                      objectFit: "contain",
                      marginTop: 12,
                      borderRadius: 10,
                    }}
                  />
                ) : (
                  <p>لم تتم إضافة شعار بعد.</p>
                )}
              </div>
            </div>
          </>
        )}

        {activeTab === "plans" && (
          <>
            <h2>الاشتراكات والأسعار</h2>
            <p>إدارة الخطط والأسعار والمزايا المعروضة للمتعلمين.</p>

            <div className="manage-list">
              {plans.map((plan) => (
                <div className="manage-row" key={plan.id}>
                  <div className="form-grid" style={{ flex: 1 }}>
                    <div className="field">
                      <label htmlFor={`plan-name-${plan.id}`}>
                        اسم الخطة
                      </label>
                      <input
                        id={`plan-name-${plan.id}`}
                        value={plan.name}
                        onChange={(event) =>
                          updatePlan(plan.id, "name", event.target.value)
                        }
                      />
                    </div>

                    <div className="field">
                      <label htmlFor={`plan-price-${plan.id}`}>
                        السعر الشهري ({currencySymbol})
                      </label>
                      <input
                        id={`plan-price-${plan.id}`}
                        type="number"
                        min="0"
                        step="0.01"
                        value={plan.price}
                        onChange={(event) =>
                          updatePlan(
                            plan.id,
                            "price",
                            Math.max(0, Number(event.target.value)),
                          )
                        }
                      />
                    </div>

                    <div className="field full">
                      <label htmlFor={`plan-description-${plan.id}`}>
                        الوصف والمزايا
                      </label>
                      <input
                        id={`plan-description-${plan.id}`}
                        value={plan.description}
                        onChange={(event) =>
                          updatePlan(
                            plan.id,
                            "description",
                            event.target.value,
                          )
                        }
                      />
                    </div>

                    <div className="field full">
                      <p style={{ margin: 0 }}>
                        السعر المعروض:{" "}
                        <strong>
                          {plan.price} {currencySymbol} شهريًا
                        </strong>
                      </p>
                    </div>
                  </div>

                  <button
                    className="row-action"
                    type="button"
                    onClick={() => deletePlan(plan.id)}
                    aria-label="حذف الخطة"
                  >
                    <Trash2 size={14} />
                    حذف
                  </button>
                </div>
              ))}
            </div>

            <button
              className="row-action"
              type="button"
              onClick={addPlan}
            >
              <Plus size={14} />
              إضافة خطة
            </button>
          </>
        )}

        {activeTab === "languages" && (
          <>
            <h2>لغات البرمجة</h2>
            <p>إدارة اللغات المتاحة لبناء المسارات والدورات التعليمية.</p>

            <div className="manage-list">
              {languages.map((language) => (
                <div className="manage-row" key={language.id}>
                  <div className="form-grid" style={{ flex: 1 }}>
                    <div className="field">
                      <label htmlFor={`language-name-${language.id}`}>
                        اسم اللغة
                      </label>
                      <input
                        id={`language-name-${language.id}`}
                        value={language.name}
                        onChange={(event) =>
                          updateLanguage(
                            language.id,
                            "name",
                            event.target.value,
                          )
                        }
                      />
                    </div>

                    <div className="field">
                      <label htmlFor={`language-count-${language.id}`}>
                        عدد الدورات
                      </label>
                      <input
                        id={`language-count-${language.id}`}
                        type="number"
                        min="0"
                        value={language.coursesCount}
                        onChange={(event) =>
                          updateLanguage(
                            language.id,
                            "coursesCount",
                            Math.max(0, Number(event.target.value)),
                          )
                        }
                      />
                    </div>

                    <div className="field full">
                      <p style={{ margin: 0 }}>
                        الحالة:{" "}
                        <strong>
                          {language.enabled ? "نشطة" : "متوقفة"}
                        </strong>
                      </p>
                    </div>
                  </div>

                  <div className="actions">
                    <button
                      className="row-action"
                      type="button"
                      onClick={() => toggleLanguage(language.id)}
                    >
                      <Power size={14} />
                      {language.enabled ? "إيقاف" : "تفعيل"}
                    </button>

                    <button
                      className="row-action"
                      type="button"
                      onClick={() => deleteLanguage(language.id)}
                    >
                      <Trash2 size={14} />
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="row-action"
              type="button"
              onClick={addLanguage}
            >
              <Plus size={14} />
              إضافة لغة
            </button>
          </>
        )}

        {activeTab === "content" && (
          <>
            <h2>الدورات والأسئلة</h2>
            <p>إدارة عناصر المحتوى التعليمي وتصنيفها.</p>

            <div className="manage-list">
              {content.map((entry) => (
                <div className="manage-row" key={entry.id}>
                  <div className="form-grid" style={{ flex: 1 }}>
                    <div className="field">
                      <label htmlFor={`content-name-${entry.id}`}>
                        العنوان
                      </label>
                      <input
                        id={`content-name-${entry.id}`}
                        value={entry.name}
                        onChange={(event) =>
                          updateContent(
                            entry.id,
                            "name",
                            event.target.value,
                          )
                        }
                      />
                    </div>

                    <div className="field">
                      <label htmlFor={`content-type-${entry.id}`}>
                        نوع المحتوى
                      </label>
                      <select
                        id={`content-type-${entry.id}`}
                        value={entry.type}
                        onChange={(event) =>
                          updateContent(
                            entry.id,
                            "type",
                            event.target.value,
                          )
                        }
                      >
                        <option value="course">دورة تعليمية</option>
                        <option value="questions">مكتبة أسئلة</option>
                      </select>
                    </div>

                    <div className="field full">
                      <label htmlFor={`content-detail-${entry.id}`}>
                        التفاصيل
                      </label>
                      <input
                        id={`content-detail-${entry.id}`}
                        value={entry.detail}
                        onChange={(event) =>
                          updateContent(
                            entry.id,
                            "detail",
                            event.target.value,
                          )
                        }
                      />
                    </div>
                  </div>

                  <button
                    className="row-action"
                    type="button"
                    onClick={() => deleteContent(entry.id)}
                  >
                    <Trash2 size={14} />
                    حذف
                  </button>
                </div>
              ))}
            </div>

            <div className="actions">
              <button
                className="row-action"
                type="button"
                onClick={() => addContent("course")}
              >
                <Plus size={14} />
                إضافة دورة
              </button>

              <button
                className="row-action"
                type="button"
                onClick={() => addContent("questions")}
              >
                <Plus size={14} />
                إضافة مكتبة أسئلة
              </button>
            </div>

            <div className="admin-intro" style={{ margin: "18px 0 0" }}>
              <CircleHelp />
              <div>
                <strong>إدارة المحتوى التعليمي</strong>
                <p>
                  يمكنك هنا تنظيم عناوين الدورات ومكتبات الأسئلة
                  وتفاصيلها. أما تحرير الدروس والأسئلة نفسها فيحتاج
                  إلى محرر محتوى تفصيلي منفصل.
                </p>
              </div>
            </div>
          </>
        )}

        <div className="admin-save-row">
          <span>{notice}</span>
          <button
            className="button-primary"
            type="button"
            onClick={saveDraft}
          >
            <Save />
            حفظ المسودة
          </button>
        </div>
      </div>
    </section>
  );
}