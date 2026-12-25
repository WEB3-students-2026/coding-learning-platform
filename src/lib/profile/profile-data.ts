import type { StudentProfile } from "./profile-types";

// ملف شخصي فارغ افتراضياً: لا بيانات وهمية في صفحة أساسية.
// عند ربط الخادم تُستبدل هذه القيم ببيانات الطالب المسجل من /api/profile/me،
// ونقاط XP والستريك تأتي أصلاً من مصدر تقدم المنصة نفسه.
export const previewProfile: StudentProfile = {
  fullName: "",
  username: "",
  email: "",
  bio: "",
  avatarInitials: "",
  xp: 0,
  streakDays: 0,
  level: 1,
  badges: [],
  achievements: [],
  enrolledCourses: [],
  certificates: [],
};
