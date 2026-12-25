// أنواع بيانات الملف الشخصي: عقد واضح بين الواجهة والخادم عند الربط لاحقاً.
export type ProfileCourse = {
  id: string;
  title: string;
  category: string;
  progressPercent: number;
  completed: boolean;
};

export type ProfileBadge = { id: string; title: string; description: string; earned: boolean };
export type ProfileAchievement = { id: string; title: string; description: string; dateLabel: string };
export type ProfileCertificate = { id: string; title: string; issuer: string; dateLabel: string };

export type StudentProfile = {
  fullName: string;
  username: string;
  email: string;
  bio: string;
  avatarInitials: string;
  xp: number;
  streakDays: number;
  level: number;
  badges: ProfileBadge[];
  achievements: ProfileAchievement[];
  enrolledCourses: ProfileCourse[];
  certificates: ProfileCertificate[];
};
