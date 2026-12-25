"use client";

import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  BarChart3,
  MessageSquare,
  Code2,
  GraduationCap,
  Settings,
  Bell,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Menu,
  ChevronLeft,
  TrendingUp,
  CheckCircle2,
  Clock,
  Layers,
  FileText,
  Send,
  MoreVertical,
  Award,
} from "lucide-react";

/* =========================
   Types
========================= */

type Course = {
  id: number;
  title: string;
  category: string;
  students: number;
  completion: number;
  status: "نشطة" | "مسودة";
};

type Module = {
  id: number;
  courseId: number;
  title: string;
  description: string;
};

type Lesson = {
  id: number;
  moduleId: number;
  title: string;
  duration: string;
};

type Challenge = {
  id: number;
  title: string;
  difficulty: string;
  course: string;
};

type Student = {
  id: number;
  name: string;
  initials: string;
  course: string;
  progress: number;
};

type Discussion = {
  id: number;
  name: string;
  question: string;
  time: string;
  reply: string;
};

/* =========================
   Initial Data
========================= */

const initialCourses: Course[] = [
  {
    id: 1,
    title: "أساسيات HTML و CSS",
    category: "تطوير الويب",
    students: 120,
    completion: 85,
    status: "نشطة",
  },
  {
    id: 2,
    title: "تعلم JavaScript",
    category: "برمجة الويب",
    students: 95,
    completion: 70,
    status: "نشطة",
  },
  {
    id: 3,
    title: "مقدمة في Python",
    category: "لغات البرمجة",
    students: 82,
    completion: 65,
    status: "نشطة",
  },
  {
    id: 4,
    title: "قواعد البيانات SQL",
    category: "قواعد البيانات",
    students: 50,
    completion: 0,
    status: "مسودة",
  },
];

const initialModules: Module[] = [
  {
    id: 1,
    courseId: 1,
    title: "مقدمة في HTML",
    description: "التعرف على أساسيات بناء صفحات الويب",
  },
  {
    id: 2,
    courseId: 1,
    title: "أساسيات CSS",
    description: "تنسيق صفحات الويب",
  },
  {
    id: 3,
    courseId: 2,
    title: "مقدمة JavaScript",
    description: "التعرف على أساسيات JavaScript",
  },
];

const initialLessons: Lesson[] = [
  {
    id: 1,
    moduleId: 1,
    title: "ما هي لغة HTML؟",
    duration: "15 دقيقة",
  },
  {
    id: 2,
    moduleId: 1,
    title: "العناصر والوسوم",
    duration: "20 دقيقة",
  },
  {
    id: 3,
    moduleId: 2,
    title: "مقدمة في CSS",
    duration: "18 دقيقة",
  },
];

const initialChallenges: Challenge[] = [
  {
    id: 1,
    title: "إنشاء صفحة HTML بسيطة",
    difficulty: "سهل",
    course: "أساسيات HTML و CSS",
  },
  {
    id: 2,
    title: "تنسيق صفحة باستخدام CSS",
    difficulty: "متوسط",
    course: "أساسيات HTML و CSS",
  },
  {
    id: 3,
    title: "إنشاء آلة حاسبة",
    difficulty: "صعب",
    course: "تعلم JavaScript",
  },
];

const initialStudents: Student[] = [
  {
    id: 1,
    name: "أحمد محمد",
    initials: "أم",
    course: "أساسيات HTML و CSS",
    progress: 92,
  },
  {
    id: 2,
    name: "سارة علي",
    initials: "سع",
    course: "تعلم JavaScript",
    progress: 78,
  },
  {
    id: 3,
    name: "محمد خالد",
    initials: "مخ",
    course: "مقدمة في Python",
    progress: 65,
  },
  {
    id: 4,
    name: "نور أحمد",
    initials: "نأ",
    course: "أساسيات HTML و CSS",
    progress: 45,
  },
];

const initialDiscussions: Discussion[] = [
  {
    id: 1,
    name: "سارة علي",
    question: "ما الفرق بين let و const في JavaScript؟",
    time: "منذ 10 دقائق",
    reply: "",
  },
  {
    id: 2,
    name: "أحمد محمد",
    question: "كيف يمكن ربط ملف CSS بصفحة HTML؟",
    time: "منذ ساعة",
    reply: "",
  },
  {
    id: 3,
    name: "نور أحمد",
    question: "هل يمكن استخدام أكثر من class للعنصر؟",
    time: "منذ يوم",
    reply: "",
  },
];

const chartData = [
  { month: "يوليو", value: 45 },
  { month: "أغسطس", value: 60 },
  { month: "سبتمبر", value: 55 },
  { month: "أكتوبر", value: 75 },
  { month: "نوفمبر", value: 68 },
  { month: "ديسمبر", value: 85 },
];

/* =========================
   Main Component
========================= */

export default function TrainerDashboard() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [modules, setModules] = useState<Module[]>(initialModules);
  const [lessons, setLessons] = useState<Lesson[]>(initialLessons);
  const [challenges, setChallenges] =
    useState<Challenge[]>(initialChallenges);

  const [students] = useState<Student[]>(initialStudents);

  const [discussions, setDiscussions] =
    useState<Discussion[]>(initialDiscussions);

  const [activeSection, setActiveSection] = useState("overview");

  const [searchTerm, setSearchTerm] = useState("");

  const [courseModal, setCourseModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState<number | null>(null);

  const [courseName, setCourseName] = useState("");
  const [courseCategory, setCourseCategory] = useState("");
  const [courseStatus, setCourseStatus] =
    useState<"نشطة" | "مسودة">("نشطة");

  const [moduleModal, setModuleModal] = useState(false);
  const [moduleName, setModuleName] = useState("");
  const [moduleDescription, setModuleDescription] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(1);

  const [lessonModal, setLessonModal] = useState(false);
  const [lessonName, setLessonName] = useState("");
  const [lessonDuration, setLessonDuration] = useState("");
  const [selectedModule, setSelectedModule] = useState(1);

  const [challengeModal, setChallengeModal] = useState(false);
  const [challengeName, setChallengeName] = useState("");
  const [challengeDifficulty, setChallengeDifficulty] = useState("سهل");
  const [challengeCourse, setChallengeCourse] = useState(
    initialCourses[0].title
  );

  const [replyModal, setReplyModal] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");

  const [selectedCourseFilter, setSelectedCourseFilter] = useState("الكل");

  /* =========================
     Navigation
  ========================= */

  const navigation = [
    {
      name: "الرئيسية",
      icon: LayoutDashboard,
      href: "#overview",
      id: "overview",
    },
    {
      name: "إدارة الدورات",
      icon: BookOpen,
      href: "#courses",
      id: "courses",
    },
    {
      name: "الوحدات والدروس",
      icon: Layers,
      href: "#modules",
      id: "modules",
    },
    {
      name: "التحديات البرمجية",
      icon: Code2,
      href: "#challenges",
      id: "challenges",
    },
    {
      name: "متابعة الطلاب",
      icon: Users,
      href: "#students",
      id: "students",
    },
    {
      name: "النقاشات",
      icon: MessageSquare,
      href: "#discussions",
      id: "discussions",
    },
    {
      name: "الإحصائيات",
      icon: BarChart3,
      href: "#statistics",
      id: "statistics",
    },
  ];

  const goToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenu(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  /* =========================
     Statistics
  ========================= */

  const totalStudents = courses.reduce(
    (total, course) => total + course.students,
    0
  );

  const activeCourses = courses.filter(
    (course) => course.status === "نشطة"
  ).length;

  const averageCompletion = useMemo(() => {
    const active = courses.filter(
      (course) => course.status === "نشطة"
    );

    if (active.length === 0) return 0;

    return Math.round(
      active.reduce((total, course) => total + course.completion, 0) /
        active.length
    );
  }, [courses]);

  const filteredCourses = courses.filter((course) =>
    `${course.title} ${course.category}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const filteredStudents =
    selectedCourseFilter === "الكل"
      ? students
      : students.filter(
          (student) => student.course === selectedCourseFilter
        );

  /* =========================
     Courses Functions
  ========================= */

  const openAddCourse = () => {
    setEditingCourse(null);
    setCourseName("");
    setCourseCategory("");
    setCourseStatus("نشطة");
    setCourseModal(true);
  };

  const openEditCourse = (course: Course) => {
    setEditingCourse(course.id);
    setCourseName(course.title);
    setCourseCategory(course.category);
    setCourseStatus(course.status);
    setCourseModal(true);
  };

  const saveCourse = () => {
    if (!courseName.trim() || !courseCategory.trim()) {
      alert("يرجى إدخال اسم الدورة والتخصص");
      return;
    }

    if (editingCourse !== null) {
      setCourses((previous) =>
        previous.map((course) =>
          course.id === editingCourse
            ? {
                ...course,
                title: courseName,
                category: courseCategory,
                status: courseStatus,
              }
            : course
        )
      );
    } else {
      const newCourse: Course = {
        id: Date.now(),
        title: courseName,
        category: courseCategory,
        students: 0,
        completion: 0,
        status: courseStatus,
      };

      setCourses((previous) => [...previous, newCourse]);
    }

    setCourseModal(false);
  };

  const deleteCourse = (id: number) => {
    const confirmed = window.confirm(
      "هل أنت متأكد من حذف هذه الدورة؟"
    );

    if (!confirmed) return;

    setCourses((previous) =>
      previous.filter((course) => course.id !== id)
    );
  };

  /* =========================
     Modules Functions
  ========================= */

  const addModule = () => {
    if (!moduleName.trim()) {
      alert("يرجى إدخال اسم الوحدة");
      return;
    }

    setModules((previous) => [
      ...previous,
      {
        id: Date.now(),
        courseId: selectedCourse,
        title: moduleName,
        description: moduleDescription,
      },
    ]);

    setModuleName("");
    setModuleDescription("");
    setModuleModal(false);
  };

  const deleteModule = (id: number) => {
    if (!window.confirm("هل تريد حذف هذه الوحدة؟")) return;

    setModules((previous) =>
      previous.filter((module) => module.id !== id)
    );

    setLessons((previous) =>
      previous.filter((lesson) => lesson.moduleId !== id)
    );
  };

  /* =========================
     Lessons Functions
  ========================= */

  const addLesson = () => {
    if (!lessonName.trim() || !lessonDuration.trim()) {
      alert("يرجى إدخال اسم الدرس ومدته");
      return;
    }

    setLessons((previous) => [
      ...previous,
      {
        id: Date.now(),
        moduleId: selectedModule,
        title: lessonName,
        duration: lessonDuration,
      },
    ]);

    setLessonName("");
    setLessonDuration("");
    setLessonModal(false);
  };

  const deleteLesson = (id: number) => {
    if (!window.confirm("هل تريد حذف هذا الدرس؟")) return;

    setLessons((previous) =>
      previous.filter((lesson) => lesson.id !== id)
    );
  };

  /* =========================
     Challenges Functions
  ========================= */

  const addChallenge = () => {
    if (!challengeName.trim()) {
      alert("يرجى إدخال اسم التحدي");
      return;
    }

    setChallenges((previous) => [
      ...previous,
      {
        id: Date.now(),
        title: challengeName,
        difficulty: challengeDifficulty,
        course: challengeCourse,
      },
    ]);

    setChallengeName("");
    setChallengeDifficulty("سهل");
    setChallengeModal(false);
  };

  const deleteChallenge = (id: number) => {
    if (!window.confirm("هل تريد حذف هذا التحدي؟")) return;

    setChallenges((previous) =>
      previous.filter((challenge) => challenge.id !== id)
    );
  };

  /* =========================
     Discussions Functions
  ========================= */

  const sendReply = () => {
    if (!replyText.trim() || replyModal === null) {
      alert("يرجى كتابة الرد أولاً");
      return;
    }

    setDiscussions((previous) =>
      previous.map((discussion) =>
        discussion.id === replyModal
          ? { ...discussion, reply: replyText }
          : discussion
      )
    );

    setReplyText("");
    setReplyModal(null);
  };

  /* =========================
     Main UI
  ========================= */

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F7F1E5] text-[#28332B]"
    >
      {/* Mobile Overlay */}

      {mobileMenu && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Sidebar */}

      <aside
        className={`fixed right-0 top-0 z-40 flex h-screen w-64 flex-col border-l border-[#E1D8BC] bg-[#28332B] text-white transition-transform duration-300 [direction:rtl]
        ${mobileMenu ? "translate-x-0" : "translate-x-full"}
        lg:translate-x-0`}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-7">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#879477]">
            <GraduationCap size={26} />
          </div>

          <div>
            <h1 className="text-xl font-bold">مَدار</h1>
            <p className="text-xs text-[#B8B99A]">
              لوحة تحكم المدرب
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6">
          <p className="mb-4 text-xs font-semibold text-[#B8B99A]">
            القائمة الرئيسية
          </p>

          <nav className="flex flex-col space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  onClick={() => goToSection(item.id)}
                  className={`flex w-full flex-row items-center justify-start gap-3 rounded-xl px-4 py-3 text-right text-sm transition ${
                    activeSection === item.id
                      ? "bg-[#53634C] text-white"
                      : "text-[#E1D8BC] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-5">
          <div className="rounded-xl bg-white/10 p-4">
            <div className="flex items-center gap-2">
              <Settings size={18} className="text-[#B8B99A]" />
              <span className="text-sm">إعدادات الحساب</span>
            </div>

            <p className="mt-2 text-xs text-[#B8B99A]">
              إدارة معلومات حسابك الشخصي
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}

      <main className="min-h-screen lg:mr-64">
        {/* Topbar */}

        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-[#E1D8BC] bg-[#F7F1E5]/95 px-5 backdrop-blur-md md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="rounded-lg p-2 hover:bg-[#E1D8BC] lg:hidden"
              aria-label="فتح القائمة"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold md:text-xl">
                لوحة تحكم المدرب
              </h2>

              <p className="hidden text-xs text-[#879477] sm:block">
                مرحباً بك، إليك ملخص نشاطك التعليمي
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-[#E1D8BC] bg-white px-3 py-2 md:flex">
              <Search size={17} className="text-[#879477]" />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  goToSection("courses");
                }}
                placeholder="ابحث عن دورة..."
                className="w-36 bg-transparent text-sm outline-none"
              />
            </div>

            <button
              className="relative rounded-xl border border-[#E1D8BC] bg-white p-2.5"
              aria-label="الإشعارات"
            >
              <Bell size={19} />

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#53634C] font-bold text-white">
                م
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-bold">محمد أحمد</p>
                <p className="text-xs text-[#879477]">مدرب</p>
              </div>
            </div>
          </div>
        </header>

        <div className="space-y-8 p-5 md:p-8">
          {/* Welcome */}

          <section
            id="overview"
            className="scroll-mt-24 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <h1 className="text-2xl font-bold md:text-3xl">
                أهلاً بك، محمد 👋
              </h1>

              <p className="mt-2 text-sm text-[#879477]">
                تابع دوراتك وطلابك وأداء المحتوى التعليمي من مكان واحد.
              </p>
            </div>

            <button
              onClick={openAddCourse}
              className="flex items-center gap-2 rounded-xl bg-[#53634C] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#28332B]"
            >
              <Plus size={19} />
              إضافة دورة جديدة
            </button>
          </section>

          {/* Statistics Cards */}

          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="إجمالي الطلاب"
              value={totalStudents.toString()}
              description="عدد الطلاب في دوراتك"
              icon={<Users size={23} />}
            />

            <StatCard
              title="إجمالي الدورات"
              value={courses.length.toString()}
              description="الدورات التي أنشأتها"
              icon={<BookOpen size={23} />}
            />

            <StatCard
              title="الدورات النشطة"
              value={activeCourses.toString()}
              description="الدورات المنشورة حالياً"
              icon={<TrendingUp size={23} />}
            />

            <StatCard
              title="متوسط الإكمال"
              value={`${averageCompletion}%`}
              description="متوسط إنجاز الطلاب"
              icon={<CheckCircle2 size={23} />}
            />
          </section>

          {/* Charts */}

          <section
            id="statistics"
            className="scroll-mt-24 grid grid-cols-1 gap-6 xl:grid-cols-3"
          >
            <div className="rounded-2xl border border-[#E1D8BC] bg-white p-6 xl:col-span-2">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <h3 className="font-bold">نسب إكمال الدورات</h3>

                  <p className="mt-1 text-xs text-[#879477]">
                    متابعة الأداء خلال الأشهر الماضية
                  </p>
                </div>

                <select className="rounded-lg border border-[#E1D8BC] bg-[#F7F1E5] px-3 py-2 text-xs outline-none">
                  <option>آخر 6 أشهر</option>
                  <option>آخر 3 أشهر</option>
                  <option>هذا العام</option>
                </select>
              </div>

              <div className="flex h-56 items-end justify-around gap-3 border-b border-[#E1D8BC] px-2">
                {chartData.map((item) => (
                  <div
                    key={item.month}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-xs font-bold text-[#53634C]">
                      {item.value}%
                    </span>

                    <div
                      className="w-full max-w-12 rounded-t-lg bg-[#879477] transition-all hover:bg-[#53634C]"
                      style={{ height: `${item.value}%` }}
                    />

                    <span className="mb-2 text-[10px] text-[#879477] sm:text-xs">
                      {item.month}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Summary */}

            <div className="rounded-2xl border border-[#E1D8BC] bg-white p-6">
              <h3 className="font-bold">ملخص الدورات</h3>

              <p className="mt-1 text-xs text-[#879477]">
                حالة الدورات التعليمية
              </p>

              <div className="my-7 flex justify-center">
                <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-[14px] border-[#E1D8BC]">
                  <div className="absolute inset-[-14px] rounded-full border-[14px] border-[#53634C] border-l-transparent border-b-transparent rotate-[-35deg]" />

                  <div className="text-center">
                    <p className="text-3xl font-bold">
                      {courses.length}
                    </p>

                    <p className="text-xs text-[#879477]">
                      إجمالي الدورات
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#53634C]" />
                    <span>نشطة</span>
                  </div>

                  <span className="font-bold">{activeCourses}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#E1D8BC]" />
                    <span>مسودة</span>
                  </div>

                  <span className="font-bold">
                    {courses.filter((c) => c.status === "مسودة").length}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Courses Management */}

          <section
            id="courses"
            className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#E1D8BC] bg-white"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E1D8BC] p-6">
              <div>
                <h3 className="font-bold">إدارة الدورات</h3>

                <p className="mt-1 text-xs text-[#879477]">
                  إضافة وتعديل وحذف الدورات التعليمية
                </p>
              </div>

              <button
                onClick={openAddCourse}
                className="flex items-center gap-2 rounded-lg bg-[#53634C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#28332B]"
              >
                <Plus size={16} />
                دورة جديدة
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-right text-sm">
                <thead className="bg-[#F7F1E5] text-xs text-[#53634C]">
                  <tr>
                    <th className="px-6 py-4">اسم الدورة</th>
                    <th className="px-6 py-4">الطلاب</th>
                    <th className="px-6 py-4">نسبة الإكمال</th>
                    <th className="px-6 py-4">الحالة</th>
                    <th className="px-6 py-4">الإجراءات</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCourses.map((course) => (
                    <tr
                      key={course.id}
                      className="border-t border-[#E1D8BC] transition hover:bg-[#F7F1E5]/70"
                    >
                      <td className="px-6 py-5">
                        <p className="font-semibold">
                          {course.title}
                        </p>

                        <p className="mt-1 text-xs text-[#879477]">
                          {course.category}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <Users size={16} className="text-[#879477]" />
                          {course.students}
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-24 overflow-hidden rounded-full bg-[#E1D8BC]">
                            <div
                              className="h-full rounded-full bg-[#53634C]"
                              style={{
                                width: `${course.completion}%`,
                              }}
                            />
                          </div>

                          <span className="text-xs font-semibold">
                            {course.completion}%
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            course.status === "نشطة"
                              ? "bg-[#E5EDE2] text-[#53634C]"
                              : "bg-[#F3EBDD] text-[#9A8254]"
                          }`}
                        >
                          {course.status}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditCourse(course)}
                            className="rounded-lg p-2 text-[#53634C] hover:bg-[#E5EDE2]"
                            title="تعديل الدورة"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            onClick={() => deleteCourse(course.id)}
                            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                            title="حذف الدورة"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredCourses.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="p-8 text-center text-sm text-[#879477]"
                      >
                        لا توجد دورات مطابقة لبحثك.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Modules and Lessons */}

          <section
            id="modules"
            className="scroll-mt-24 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold">
                  إدارة الوحدات والدروس
                </h3>

                <p className="mt-1 text-xs text-[#879477]">
                  تنظيم المحتوى التعليمي داخل الدورات
                </p>
              </div>

              <button
                onClick={() => {
                  setModuleName("");
                  setModuleDescription("");
                  setModuleModal(true);
                }}
                className="flex items-center gap-2 rounded-xl bg-[#53634C] px-4 py-3 text-sm font-semibold text-white hover:bg-[#28332B]"
              >
                <Plus size={17} />
                إضافة وحدة
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {modules.map((module) => {
                const course = courses.find(
                  (item) => item.id === module.courseId
                );

                const moduleLessons = lessons.filter(
                  (lesson) => lesson.moduleId === module.id
                );

                return (
                  <div
                    key={module.id}
                    className="rounded-2xl border border-[#E1D8BC] bg-white p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-[#E1D8BC]/60 p-3 text-[#53634C]">
                          <Layers size={22} />
                        </div>

                        <div>
                          <h4 className="font-bold">
                            {module.title}
                          </h4>

                          <p className="mt-1 text-xs text-[#879477]">
                            {course?.title || "دورة محذوفة"}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => deleteModule(module.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                        title="حذف الوحدة"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <p className="my-4 text-sm text-[#879477]">
                      {module.description}
                    </p>

                    <div className="mb-4 flex items-center justify-between border-t border-[#E1D8BC] pt-4">
                      <span className="text-sm font-semibold">
                        الدروس ({moduleLessons.length})
                      </span>

                      <button
                        onClick={() => {
                          setSelectedModule(module.id);
                          setLessonName("");
                          setLessonDuration("");
                          setLessonModal(true);
                        }}
                        className="flex items-center gap-1 text-xs font-semibold text-[#53634C] hover:underline"
                      >
                        <Plus size={15} />
                        إضافة درس
                      </button>
                    </div>

                    <div className="space-y-3">
                      {moduleLessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          className="flex items-center justify-between gap-3 rounded-xl bg-[#F7F1E5] p-3"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <FileText
                              size={17}
                              className="shrink-0 text-[#879477]"
                            />

                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold">
                                {lesson.title}
                              </p>

                              <p className="mt-1 text-xs text-[#879477]">
                                {lesson.duration}
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => deleteLesson(lesson.id)}
                            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                            title="حذف الدرس"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}

                      {moduleLessons.length === 0 && (
                        <p className="py-3 text-center text-xs text-[#879477]">
                          لا توجد دروس في هذه الوحدة بعد.
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}

              {modules.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#B8B99A] bg-white p-8 text-center text-sm text-[#879477] xl:col-span-2">
                  لم تتم إضافة أي وحدات بعد.
                </div>
              )}
            </div>
          </section>

          {/* Challenges */}

          <section
            id="challenges"
            className="scroll-mt-24 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold">
                  إدارة التحديات البرمجية
                </h3>

                <p className="mt-1 text-xs text-[#879477]">
                  إنشاء تحديات واختبار مهارات الطلاب
                </p>
              </div>

              <button
                onClick={() => setChallengeModal(true)}
                className="flex items-center gap-2 rounded-xl bg-[#53634C] px-4 py-3 text-sm font-semibold text-white hover:bg-[#28332B]"
              >
                <Plus size={17} />
                إنشاء تحدٍ جديد
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {challenges.map((challenge) => (
                <div
                  key={challenge.id}
                  className="rounded-2xl border border-[#E1D8BC] bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="rounded-xl bg-[#E1D8BC]/60 p-3 text-[#53634C]">
                      <Code2 size={23} />
                    </div>

                    <button
                      onClick={() => deleteChallenge(challenge.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      title="حذف التحدي"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <h4 className="font-bold">{challenge.title}</h4>

                  <p className="mt-2 text-xs text-[#879477]">
                    {challenge.course}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E1D8BC] pt-4">
                    <span className="text-xs text-[#879477]">
                      مستوى الصعوبة
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        challenge.difficulty === "سهل"
                          ? "bg-green-100 text-green-700"
                          : challenge.difficulty === "متوسط"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {challenge.difficulty}
                    </span>
                  </div>
                </div>
              ))}

              {challenges.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#B8B99A] bg-white p-8 text-center text-sm text-[#879477] md:col-span-2 xl:col-span-3">
                  لم تتم إضافة أي تحديات بعد.
                </div>
              )}
            </div>
          </section>

          {/* Students */}

          <section
            id="students"
            className="scroll-mt-24 rounded-2xl border border-[#E1D8BC] bg-white p-6"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold">متابعة الطلاب</h3>

                <p className="mt-1 text-xs text-[#879477]">
                  متابعة مستوى تقدم الطلاب في الدورات
                </p>
              </div>

              <select
                value={selectedCourseFilter}
                onChange={(e) =>
                  setSelectedCourseFilter(e.target.value)
                }
                className="rounded-lg border border-[#E1D8BC] bg-[#F7F1E5] px-3 py-2 text-xs outline-none"
              >
                <option value="الكل">جميع الدورات</option>

                {courses.map((course) => (
                  <option key={course.id} value={course.title}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-right text-sm">
                <thead className="bg-[#F7F1E5] text-xs text-[#53634C]">
                  <tr>
                    <th className="rounded-r-lg px-4 py-4">الطالب</th>
                    <th className="px-4 py-4">الدورة</th>
                    <th className="px-4 py-4">نسبة التقدم</th>
                    <th className="rounded-l-lg px-4 py-4">الحالة</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr
                      key={student.id}
                      className="border-b border-[#E1D8BC] last:border-0"
                    >
                      <td className="px-4 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E1D8BC] font-bold text-[#53634C]">
                            {student.initials}
                          </div>

                          <span className="font-semibold">
                            {student.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-5 text-xs text-[#879477]">
                        {student.course}
                      </td>

                      <td className="px-4 py-5">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-24 overflow-hidden rounded-full bg-[#E1D8BC]">
                            <div
                              className="h-full rounded-full bg-[#53634C]"
                              style={{
                                width: `${student.progress}%`,
                              }}
                            />
                          </div>

                          <span className="text-xs font-bold">
                            {student.progress}%
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            student.progress >= 75
                              ? "bg-green-100 text-green-700"
                              : student.progress >= 50
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {student.progress >= 75
                            ? "متقدم"
                            : student.progress >= 50
                              ? "متوسط"
                              : "بحاجة للمتابعة"}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {filteredStudents.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-8 text-center text-sm text-[#879477]"
                      >
                        لا يوجد طلاب في هذه الدورة ضمن البيانات التجريبية.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Discussions */}

          <section
            id="discussions"
            className="scroll-mt-24 rounded-2xl border border-[#E1D8BC] bg-white p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-bold">إدارة النقاشات</h3>

                <p className="mt-1 text-xs text-[#879477]">
                  أسئلة واستفسارات الطلاب
                </p>
              </div>

              <div className="rounded-lg bg-[#E1D8BC]/50 p-2 text-[#53634C]">
                <MessageSquare size={19} />
              </div>
            </div>

            <div className="space-y-4">
              {discussions.map((discussion) => (
                <div
                  key={discussion.id}
                  className="rounded-xl border border-[#E1D8BC] p-4 transition hover:bg-[#F7F1E5]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold">
                      {discussion.name}
                    </p>

                    <span className="text-[10px] text-[#879477]">
                      {discussion.time}
                    </span>
                  </div>

                  <p className="my-3 text-sm text-[#53634C]">
                    {discussion.question}
                  </p>

                  {discussion.reply ? (
                    <div className="rounded-lg bg-[#E5EDE2] p-3">
                      <p className="text-xs font-bold text-[#53634C]">
                        رد المدرب:
                      </p>

                      <p className="mt-2 text-sm text-[#28332B]">
                        {discussion.reply}
                      </p>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setReplyModal(discussion.id);
                        setReplyText("");
                      }}
                      className="flex items-center gap-2 text-xs font-semibold text-[#53634C] hover:underline"
                    >
                      <Send size={14} />
                      الرد على السؤال
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Footer */}

          <footer className="border-t border-[#E1D8BC] py-5 text-center text-xs text-[#879477]">
            © 2026 منصة مدار التعليمية - جميع الحقوق محفوظة
          </footer>
        </div>
      </main>

      {/* =========================
          Course Modal
      ========================= */}

      {courseModal && (
        <Modal
          title={
            editingCourse !== null
              ? "تعديل الدورة"
              : "إضافة دورة جديدة"
          }
          subtitle="أدخل بيانات الدورة التعليمية"
          onClose={() => setCourseModal(false)}
        >
          <div className="space-y-4">
            <FormField label="اسم الدورة">
              <input
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                placeholder="مثال: تعلم JavaScript"
                className="form-input"
              />
            </FormField>

            <FormField label="التخصص">
              <input
                value={courseCategory}
                onChange={(e) => setCourseCategory(e.target.value)}
                placeholder="مثال: تطوير الويب"
                className="form-input"
              />
            </FormField>

            <FormField label="حالة الدورة">
              <select
                value={courseStatus}
                onChange={(e) =>
                  setCourseStatus(e.target.value as "نشطة" | "مسودة")
                }
                className="form-input"
              >
                <option value="نشطة">نشطة</option>
                <option value="مسودة">مسودة</option>
              </select>
            </FormField>
          </div>

          <ModalActions
            onCancel={() => setCourseModal(false)}
            onSave={saveCourse}
            saveText={editingCourse !== null ? "حفظ التعديلات" : "إضافة الدورة"}
          />
        </Modal>
      )}

      {/* =========================
          Module Modal
      ========================= */}

      {moduleModal && (
        <Modal
          title="إضافة وحدة جديدة"
          subtitle="أدخل معلومات الوحدة التعليمية"
          onClose={() => setModuleModal(false)}
        >
          <div className="space-y-4">
            <FormField label="الدورة">
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(Number(e.target.value))}
                className="form-input"
              >
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="اسم الوحدة">
              <input
                value={moduleName}
                onChange={(e) => setModuleName(e.target.value)}
                placeholder="مثال: أساسيات HTML"
                className="form-input"
              />
            </FormField>

            <FormField label="وصف الوحدة">
              <textarea
                value={moduleDescription}
                onChange={(e) =>
                  setModuleDescription(e.target.value)
                }
                placeholder="اكتب وصفاً مختصراً للوحدة"
                className="form-input min-h-24 resize-none"
              />
            </FormField>
          </div>

          <ModalActions
            onCancel={() => setModuleModal(false)}
            onSave={addModule}
            saveText="إضافة الوحدة"
          />
        </Modal>
      )}

      {/* =========================
          Lesson Modal
      ========================= */}

      {lessonModal && (
        <Modal
          title="إضافة درس جديد"
          subtitle="أدخل بيانات الدرس"
          onClose={() => setLessonModal(false)}
        >
          <div className="space-y-4">
            <FormField label="اسم الدرس">
              <input
                value={lessonName}
                onChange={(e) => setLessonName(e.target.value)}
                placeholder="مثال: مقدمة في HTML"
                className="form-input"
              />
            </FormField>

            <FormField label="مدة الدرس">
              <input
                value={lessonDuration}
                onChange={(e) => setLessonDuration(e.target.value)}
                placeholder="مثال: 20 دقيقة"
                className="form-input"
              />
            </FormField>
          </div>

          <ModalActions
            onCancel={() => setLessonModal(false)}
            onSave={addLesson}
            saveText="إضافة الدرس"
          />
        </Modal>
      )}

      {/* =========================
          Challenge Modal
      ========================= */}

      {challengeModal && (
        <Modal
          title="إنشاء تحدٍ برمجي"
          subtitle="أدخل معلومات التحدي الجديد"
          onClose={() => setChallengeModal(false)}
        >
          <div className="space-y-4">
            <FormField label="اسم التحدي">
              <input
                value={challengeName}
                onChange={(e) => setChallengeName(e.target.value)}
                placeholder="مثال: إنشاء آلة حاسبة"
                className="form-input"
              />
            </FormField>

            <FormField label="الدورة">
              <select
                value={challengeCourse}
                onChange={(e) => setChallengeCourse(e.target.value)}
                className="form-input"
              >
                {courses.map((course) => (
                  <option key={course.id} value={course.title}>
                    {course.title}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="مستوى الصعوبة">
              <select
                value={challengeDifficulty}
                onChange={(e) =>
                  setChallengeDifficulty(e.target.value)
                }
                className="form-input"
              >
                <option value="سهل">سهل</option>
                <option value="متوسط">متوسط</option>
                <option value="صعب">صعب</option>
              </select>
            </FormField>
          </div>

          <ModalActions
            onCancel={() => setChallengeModal(false)}
            onSave={addChallenge}
            saveText="إنشاء التحدي"
          />
        </Modal>
      )}

      {/* =========================
          Reply Modal
      ========================= */}

      {replyModal !== null && (
        <Modal
          title="الرد على سؤال الطالب"
          subtitle="اكتب إجابتك على استفسار الطالب"
          onClose={() => setReplyModal(null)}
        >
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="اكتب ردك هنا..."
            className="form-input min-h-32 resize-none"
          />

          <ModalActions
            onCancel={() => setReplyModal(null)}
            onSave={sendReply}
            saveText="إرسال الرد"
          />
        </Modal>
      )}

      {/* Form Styles */}

      <style jsx global>{`
        .form-input {
          width: 100%;
          border: 1px solid #e1d8bc;
          border-radius: 12px;
          padding: 12px 14px;
          font-size: 14px;
          outline: none;
          background: white;
          color: #28332b;
          transition: border-color 0.2s;
        }

        .form-input:focus {
          border-color: #53634c;
        }

        .form-input::placeholder {
          color: #a3a995;
        }
      `}</style>
    </div>
  );
}

/* =========================
   Reusable Components
========================= */

function StatCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#E1D8BC] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E1D8BC]/60 text-[#53634C]">
          {icon}
        </div>

        <TrendingUp size={19} className="text-[#879477]" />
      </div>

      <p className="mt-5 text-sm text-[#879477]">{title}</p>

      <h3 className="mt-2 text-3xl font-bold text-[#28332B]">
        {value}
      </h3>

      <p className="mt-2 text-xs text-[#879477]">{description}</p>
    </div>
  );
}

function Modal({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#28332B]">
              {title}
            </h3>

            <p className="mt-1 text-xs text-[#879477]">
              {subtitle}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#879477] hover:bg-[#F7F1E5]"
            aria-label="إغلاق"
          >
            <X size={21} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#28332B]">
        {label}
      </label>

      {children}
    </div>
  );
}

function ModalActions({
  onCancel,
  onSave,
  saveText,
}: {
  onCancel: () => void;
  onSave: () => void;
  saveText: string;
}) {
  return (
    <div className="mt-7 flex gap-3">
      <button
        onClick={onSave}
        className="flex-1 rounded-xl bg-[#53634C] py-3 text-sm font-semibold text-white transition hover:bg-[#28332B]"
      >
        {saveText}
      </button>

      <button
        onClick={onCancel}
        className="rounded-xl bg-[#F7F1E5] px-5 py-3 text-sm font-semibold text-[#53634C]"
      >
        إلغاء
      </button>
    </div>
  );
}