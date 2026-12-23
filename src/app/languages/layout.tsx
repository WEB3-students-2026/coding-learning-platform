import type { ReactNode } from "react";
import { LocaleProvider } from "@/components/languages/locale-provider";
import "@/styles/languages.css";

// يحيط صفحات اللغات كلها بمزوّد اللغة (عربي/إنجليزي) فتبقى الصفحة المختارة عند التنقل بينها.
export default function LanguagesLayout({ children }: { children: ReactNode }) {
  return <LocaleProvider>{children}</LocaleProvider>;
}
