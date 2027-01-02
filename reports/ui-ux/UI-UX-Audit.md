# مدار | تقرير اختبار واجهة المستخدم وتجربة الاستخدام
# Madar | UI/UX & Web Testing Report

**المختبر / Tester:** Mohanad Al-Barghouth  
**الفرع / Branch:** `test/mohanad-ui-ux`  
**بيئة الاختبار / Environment:** Windows, desktop browser, `http://localhost:3000`  
**تاريخ الأدلة / Evidence dates:** 2026-12-31 – 2027-01-02  
**النطاق / Scope:** 10 reports, Arabic & English; documentation only, no application code changes.

> **ملاحظة:** هذه التقارير العشرة هي النسخة المعتمدة من المختبر. الملاحظات التقنية من فحص المختبر للكود؛ لم تُراجع ملفات المصدر بصورة مستقلة عند إعداد هذه النسخة. الصور تدعم الملاحظات البصرية، أما السلوك الوظيفي فيحتاج إلى إعادة إنتاج حيث لم توثق نتيجته بصورة كافية. غياب الحسابات والحفظ على الخادم من حدود النسخة المذكورة في README، وليس خطأً مؤكداً.
>
> **Note:** These are the ten reports selected by the tester. Code observations are reported by the tester and have not been independently verified for this edition. Screenshots support visual findings; functional behavior requires reproduction where evidence is insufficient. Accounts and server-side persistence are documented limitations of the current version, not confirmed defects.

---

## القسم الأول – اللغة العربية

### 1. غياب ملف تعريف أو تسجيل دخول للطالب وربط التقدم بحساب

**ملاحظة:** اقتراح تطوير مستقبلي خارج نطاق النسخة الحالية وفق README؛ التقدم محفوظ محلياً في المتصفح.

**المرفقات:** [الصفحة الرئيسية](screenshots/01-home-initial.png).

---

### 2. تضارب الحقول التحريرية في تبويبات لوحة الإدارة (لغات البرمجة والدورات والأسئلة)

**البيئة:** `localhost:3000/admin` – تبويبات لغات البرمجة والدورات والأسئلة.

**الخطوات لإعادة الإنتاج:** افتح تبويب لغات البرمجة أو الدورات والأسئلة وراجع الحقول الظاهرة بجانب أزرار إضافة لغة وإضافة عنصر.

**النتيجة الفعلية:** تعرض الحقول بيانات نصية مدمجة مثل نشطة 8 دورات ودورة 12 درسًا 36 سؤالًا داخل حقول تبدو قابلة للتحرير دون وجود نماذج واضحة أو ربط حفظ فعلي، مع وجود أزرار إضافة لا يظهر أثرها في المعاينة.

**النتيجة المتوقعة:** فصل العرض عن الإدخال بوضوح أو تمييز الحقول للقراءة فقط حتى ربط قاعدة البيانات والصلاحيات.

**ملاحظة:** الحفظ المحلي للمسودات مقصود وفق README. يلزم اختبار أزرار الإضافة والحفظ لتأكيد سلوكها.

**المرفقات:** [لغات البرمجة](screenshots/08-admin-languages.png)، [الدورات والأسئلة](screenshots/09-admin-content.png).

---

### 3. زر إعدادات المنصة في القائمة الجانبية لا يعمل

**البيئة:** `localhost:3000/admin#settings` – القائمة الجانبية في لوحة الإدارة.

**الخطوات لإعادة الإنتاج:** افتح لوحة الإدارة ثم اضغط على زر إعدادات المنصة في أسفل القائمة الجانبية.

**النتيجة الفعلية:** بحسب نتيجة المختبر، الزر يشير إلى الرابط `localhost:3000/admin#settings` لكنه لا يفتح قسم إعدادات مستقلاً أو لا ينفذ إجراءً واضحًا، كما أن التنبيه أعلى الصفحة يوضح أن اللوحة تأسيسية للمعاينة ولا تحفظ التغييرات بصورة دائمة.

**النتيجة المتوقعة:** إما ربط الزر بقسم إعدادات فعلي موجود داخل الصفحة أو إخفاؤه أو تعطيله مع توضيح حالته للمستخدم.

**ملاحظة:** الصورة تثبت وجهة الرابط، ويُعاد اختبار النقر لتأكيد سلوكه.

**المرفقات:** [لوحة الإدارة](screenshots/06-admin-identity.png)، [رابط إعدادات المنصة](screenshots/10-admin-settings-link.png).

---

### 4. عدم اتساق عدادات مسارات ولغات في صفحة اللغات

**البيئة:** `localhost:3000` – صفحة لغات البرمجة.

**الخطوات لإعادة الإنتاج:** افتح صفحة اللغات وقارن العناوين الفرعية مع البطاقات الظاهرة.

**النتيجة الفعلية:** يظهر تحت متاحة للتعلّم الآن عداد 4 مسارات مع 4 لغات، وتحت قريبًا عداد 4 لغات. ويظهر رابط مثل `localhost:3000/courses#course-python` عند الإشارة إلى بطاقة Python المتاحة.

**النتيجة المتوقعة:** توحيد المصطلحات والتأكد من أن الروابط الفرعية تقود إلى وجهات متطابقة مع حالة المسار.

**المرفقات:** [صفحة اللغات](screenshots/04-languages.png).

---

### 5. انعكاس تسمية لغة C++ إلى ++C في صفحة اللغات

**البيئة:** `localhost:3000` – قسم قريبًا في صفحة لغات البرمجة.

**الخطوات لإعادة الإنتاج:** افتح صفحة اللغات وانظر إلى بطاقة C++ ضمن قريبًا.

**النتيجة الفعلية:** تظهر التسمية `++C` بدلاً من `C++`، ويُحتمل أن يكون السبب تأثير اتجاه RTL أو النص الخام.

**النتيجة المتوقعة:** عرض `C++` بشكل صحيح عبر عزل اتجاه النص أو استخدام `bdi`.

**المرفقات:** [صفحة اللغات](screenshots/04-languages.png).

---

### 6. فصل بيانات المسارات في /courses عن المنهج والتقدم الحقيقي

**الخطوات لإعادة الإنتاج:** افتح `/` وقارن أعداد الدروس ونسب الإنجاز مع ما يُعرض في `/courses`.

**النتيجة الفعلية:** تعرض `/courses` أرقامًا مثل 65% و30%؛ وبحسب فحص المختبر للكود، فهي قيم ثابتة من `TRACKS_DATA` ولا تتزامن مع `courses` في `@/lib/curriculum` أو `useLearningProgress()`.

**النتيجة المتوقعة:** ربط الصفحة بنفس مصدر البيانات وحالة التقدم لضمان اتساق تجربة المستخدم.

**المرفقات:** [الصفحة الرئيسية](screenshots/01-home-initial.png)، [المسارات](screenshots/02-courses.png).

---

### 7. عدم توحيد مسار الانتقال إلى الدروس بين /courses والصفحة الرئيسية

**الخطوات لإعادة الإنتاج:** قارن رابط زر البدء في `src/app/page.tsx` مع رابط الزر في `src/app/courses/page.tsx`.

**النتيجة الفعلية:** بحسب فحص المختبر، يوجّه `/courses` إلى `/lesson?track=${track.id}` بينما الصفحة الرئيسية تستخدم `/learn/${next.slug}`.

**النتيجة المتوقعة:** توحيد مسار الانتقال أو ضمان عمل المسارين بصورة صحيحة وعدم حدوث 404 أو كسر في تدفق التعلّم.

**ملاحظة:** اختلاف الروابط وحده لا يثبت وقوع خطأ 404؛ يلزم اختبار الوجهتين.

**المرفقات:** [الصفحة الرئيسية](screenshots/01-home-initial.png)، [المسارات](screenshots/02-courses.png) (سياق بصري فقط).

---

### 8. زر الإجراء في بطاقات /courses يبدو فارغًا بصريًا

**البيئة:** `localhost:3000/courses` (Desktop).

**الخطوات لإعادة الإنتاج:** افتح `/courses` وانظر إلى أسفل بطاقات المسارات (تطوير الخلفية وقواعد البيانات، تطوير واجهات الويب الحديثة).

**النتيجة الفعلية:** يظهر شريط داكن عريض أسفل كل بطاقة بلا نص واضح.

**النتيجة المتوقعة:** ظهور نص الإجراء بوضوح (ابدأ المسار الآن / متابعة التعلّم / مراجعة المسار) مع تباين كافٍ.

**الملاحظة التقنية:** بحسب فحص المختبر، النص موجود في الكود داخل `<Link>`، لذا يُرجّح وجود تعارض CSS أو مشكلة تباين أو قاعدة عامة تطغى على تنسيق الرابط.

**المرفقات:** [صفحة المسارات](screenshots/02-courses.png).

---

### 9. اختفاء القائمة الجانبية والشريط العلوي في /courses

**البيئة:** Next.js 15.5.27 (Turbopack) — `localhost:3000/courses` (Desktop)، بحسب بيئة المختبر.

**الخطوات لإعادة الإنتاج:** افتح الصفحة الرئيسية `/` ثم انتقل إلى مسارات التعلّم (`/courses`).

**النتيجة الفعلية:** تختفي القائمة الجانبية اليمنى والشريط العلوي بالكامل، ولا يظهر تنقل داخلي للعودة في الجزء المصوّر من الصفحة.

**النتيجة المتوقعة:** بقاء غلاف التنقل الموحد (`AppShell`) ظاهرًا كما في الصفحة الرئيسية.

**السبب المحتمل من الفحص:** بحسب فحص المختبر، `src/app/layout.tsx` يلف التطبيق بـ `ProgressProvider` فقط دون `AppShell`، بينما `src/app/page.tsx` يستخدم `AppShell` و`src/app/courses/page.tsx` يبدأ بـ `<div>` مستقل.

**المرفقات:** [الصفحة الرئيسية](screenshots/01-home-initial.png)، [صفحة المسارات](screenshots/02-courses.png).

---

### 10. صغر حجم الخط في بعض واجهات المنصة وتأثيره على سهولة القراءة

**البيئة:** `localhost:3000` – مختلف صفحات المنصة (Desktop).

**الخطوات لإعادة الإنتاج:** افتح الصفحة الرئيسية وصفحة لغات البرمجة وصفحة الإنجازات والجوائز ولوحة الإدارة، وراجع أحجام الخطوط المستخدمة في النصوص الوصفية والعناوين الفرعية وبطاقات المحتوى والقائمة الجانبية.

**النتيجة الفعلية:** تظهر بعض النصوص بأحجام صغيرة نسبيًا، مما قد يجعل قراءتها صعبة، خصوصًا للمستخدمين الذين يعانون من ضعف البصر أو يستخدمون شاشات صغيرة، ويؤثر ذلك على راحة المستخدم أثناء التعلّم والتنقل داخل المنصة.

**النتيجة المتوقعة:** زيادة حجم الخط بشكل طفيف ومدروس، خصوصًا في النصوص الوصفية والثانوية، مع الحفاظ على التسلسل البصري للعناوين وتناسق التصميم، وضمان سهولة القراءة على مختلف أحجام الشاشات وإمكانية تكبير النص دون التأثير على تخطيط الواجهة.

**التصنيف:** تحسين قابلية القراءة وإمكانية الوصول (UI/UX). الأولوية المقترحة: متوسطة.

**ملاحظة:** يمكن لفريق التصميم تجربة 16px للنص الأساسي و14–15px للنصوص الثانوية المهمة، واستخدام وحدات `rem` واختبار التكبير إلى 200%. هذه مقترحات وليست قياسات فعلية أو إثباتاً لمخالفة معيار وصول؛ لم يُنفذ اختبار التكبير بعد.

**المرفقات:** [الرئيسية](screenshots/11-home-recheck.png)، [اللغات](screenshots/04-languages.png)، [الإنجازات](screenshots/05-achievements.png)، [لوحة الإدارة](screenshots/06-admin-identity.png).

---

## القسم الثاني – English

### 1. Lack of a student profile or login system to link learning progress to an account

**Note:** Future enhancement outside the current release scope according to the README; progress is stored locally in the browser.

**Attachments:** [Homepage](screenshots/01-home-initial.png).

---

### 2. Conflicting input fields across the admin dashboard tabs (Programming Languages, Courses, and Questions)

**Environment:** `localhost:3000/admin` – Programming Languages, Courses, and Questions tabs.

**Steps to Reproduce:** Open the Programming Languages, Courses, or Questions tab and review the fields displayed next to the Add Language and Add Item buttons.

**Actual Result:** The fields display combined text data, such as Active 8 Courses and Course 12 Lessons 36 Questions, within seemingly editable fields without clearly defined forms or functional save mechanisms. Additionally, the Add buttons have no visible effect in the preview, as reported by the tester.

**Expected Result:** Clearly separate data display from user input, or mark the fields as read-only until database integration and access permissions are implemented.

**Note:** Local draft persistence is intentional according to the README. Test the Add and Save actions to confirm their behavior.

**Attachments:** [Programming Languages](screenshots/08-admin-languages.png), [Courses and Questions](screenshots/09-admin-content.png).

---

### 3. The Platform Settings button in the sidebar does not work

**Environment:** `localhost:3000/admin#settings` – Admin dashboard sidebar.

**Steps to Reproduce:** Open the admin dashboard and click the Platform Settings button at the bottom of the sidebar.

**Actual Result:** According to the tester, the button points to `localhost:3000/admin#settings` but does not open a dedicated settings section or perform any apparent action. The notification at the top of the page states that the dashboard is a preliminary preview without permanent server-side saving.

**Expected Result:** Either link the button to an existing functional settings section within the page or hide or disable it and clearly communicate its status to the user.

**Note:** The screenshot establishes the link destination; repeat the click test to confirm its behavior.

**Attachments:** [Admin dashboard](screenshots/06-admin-identity.png), [Settings link](screenshots/10-admin-settings-link.png).

---

### 4. Inconsistent learning path and language counts on the Languages page

**Environment:** `localhost:3000` – Programming Languages page.

**Steps to Reproduce:** Open the Languages page and compare the section headings with the displayed cards.

**Actual Result:** The Available to Learn Now section displays a count of 4 learning paths alongside 4 programming languages, while the Coming Soon section displays a count of 4 languages. A link such as `localhost:3000/courses#course-python` appears when hovering over the available Python card.

**Expected Result:** Standardize the terminology and ensure that each link leads to a destination that matches the corresponding learning path’s availability status.

**Attachments:** [Languages page](screenshots/04-languages.png).

---

### 5. C++ is incorrectly displayed as ++C on the Languages page

**Environment:** `localhost:3000` – Coming Soon section on the Programming Languages page.

**Steps to Reproduce:** Open the Languages page and inspect the C++ card in the Coming Soon section.

**Actual Result:** The language name appears as `++C` instead of `C++`, potentially due to RTL text direction or the underlying raw text.

**Expected Result:** Display `C++` correctly by isolating the text direction or using the `bdi` element.

**Attachments:** [Languages page](screenshots/04-languages.png).

---

### 6. Learning path data on /courses is disconnected from the actual curriculum and learning progress

**Steps to Reproduce:** Open `/` and compare the lesson counts and completion percentages with those displayed on `/courses`.

**Actual Result:** The `/courses` page displays values such as 65% and 30%. According to the tester's code inspection, these are hardcoded values from `TRACKS_DATA` that are not synchronized with `courses` in `@/lib/curriculum` or `useLearningProgress()`.

**Expected Result:** Connect the page to the same data source and learning progress state to ensure a consistent user experience.

**Attachments:** [Homepage](screenshots/01-home-initial.png), [Courses](screenshots/02-courses.png).

---

### 7. Inconsistent lesson navigation between /courses and the homepage

**Steps to Reproduce:** Compare the Start button link in `src/app/page.tsx` with the corresponding button link in `src/app/courses/page.tsx`.

**Actual Result:** According to the tester's code inspection, `/courses` redirects to `/lesson?track=${track.id}`, while the homepage uses `/learn/${next.slug}`.

**Expected Result:** Standardize the navigation route or ensure that both routes work correctly to prevent 404 errors or interruptions in the learning flow.

**Note:** Different URL patterns alone do not establish a 404 error; test both destinations.

**Attachments:** [Homepage](screenshots/01-home-initial.png), [Courses](screenshots/02-courses.png) (visual context only).

---

### 8. The action button on /courses cards appears visually empty

**Environment:** `localhost:3000/courses` (Desktop).

**Steps to Reproduce:** Open `/courses` and inspect the bottom of the learning path cards (Backend Development and Databases, Modern Web Frontend Development).

**Actual Result:** A wide, dark bar appears at the bottom of each card with no clearly visible text.

**Expected Result:** The action text (Start Path Now / Continue Learning / Review Path) should be clearly visible with sufficient contrast.

**Technical Note:** According to the tester, the text exists in the code inside the `<Link>` component, suggesting a CSS conflict, insufficient contrast, or a global CSS rule overriding the link styling.

**Attachments:** [Courses page](screenshots/02-courses.png).

---

### 9. The sidebar and top navigation bar are missing on /courses

**Environment:** Next.js 15.5.27 (Turbopack) — `localhost:3000/courses` (Desktop), as reported by the tester.

**Steps to Reproduce:** Open the homepage `/` and navigate to Learning Paths (`/courses`).

**Actual Result:** The right sidebar and top navigation bar disappear completely, leaving no visible internal navigation option to return to the homepage in the captured portion of the page.

**Expected Result:** The shared navigation layout (`AppShell`) should remain visible, consistent with the homepage.

**Possible Cause Based on Code Inspection:** According to the tester, `src/app/layout.tsx` wraps the application with `ProgressProvider` only, without `AppShell`. Meanwhile, `src/app/page.tsx` uses `AppShell`, and `src/app/courses/page.tsx` starts with a standalone `<div>` element.

**Attachments:** [Homepage](screenshots/01-home-initial.png), [Courses page](screenshots/02-courses.png).

---

### 10. Small font sizes across some platform interfaces affect readability and accessibility

**Environment:** `localhost:3000` – Various platform pages (Desktop).

**Steps to Reproduce:** Open the homepage, Programming Languages page, Achievements and Rewards page, and Admin Dashboard. Review the font sizes used in descriptive text, subtitles, content cards, and sidebar navigation.

**Actual Result:** Some text elements appear relatively small, which may make them difficult to read, particularly for users with visual impairments or those using smaller screens. This may negatively affect user comfort while learning and navigating the platform.

**Expected Result:** Slightly increase font sizes, particularly for descriptive and secondary text, while maintaining visual hierarchy and design consistency. Ensure comfortable readability across different screen sizes and support text resizing without negatively affecting the interface layout.

**Category:** UI/UX – Readability and Accessibility Improvement. Suggested priority: Medium.

**Note:** The design team may consider 16px for body text, 14–15px for important secondary text, `rem` units, and testing at 200% zoom. These are suggestions, not measured current font sizes or proof of an accessibility violation; the zoom test has not been performed.

**Attachments:** [Homepage](screenshots/11-home-recheck.png), [Languages](screenshots/04-languages.png), [Achievements](screenshots/05-achievements.png), [Admin Dashboard](screenshots/06-admin-identity.png).

---

## المرفقات الإضافية / Additional screenshots

[التدريب العملي / Practice](screenshots/03-practice.png) · [الاشتراكات والأسعار / Plans and Pricing](screenshots/07-admin-plans.png)

هذه الصور للسياق فقط وليست تقارير إضافية. / These images are for context only and do not constitute additional reports.
