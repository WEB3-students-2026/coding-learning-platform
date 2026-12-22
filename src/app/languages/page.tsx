import type { Metadata } from "next";
import { LanguageHub } from "@/components/languages/language-hub";

export const metadata: Metadata = {
  title: "لغات البرمجة | مدار",
  description: "كتالوج لغات البرمجة: PHP وSQL وHTML وCSS وJava وJavaScript وPython وC#.",
};

export default function LanguagesPage() {
  return <LanguageHub />;
}
