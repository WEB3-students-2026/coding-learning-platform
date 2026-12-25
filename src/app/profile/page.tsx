// صفحة الملف الشخصي داخل هيكل الموقع الرئيسي، ويصل إليها الطالب من زر القائمة الجانبية.
import { AppShell } from "@/components/app-shell";
import { ProfileView } from "@/components/profile/profile-view";

export default function ProfilePage() {
  return (
    <AppShell active="profile" title="الملف الشخصي" description="معلوماتك وإنجازاتك وتقدمك ودوراتك وشهاداتك في منصة مدار.">
      <ProfileView />
    </AppShell>
  );
}
