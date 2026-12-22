"use client";

import { getContentCounts, getLanguageContent } from "@/lib/languages/content";
import { unitForms } from "@/lib/languages/dictionary";
import { plural } from "@/lib/languages/format";
import type { LanguageMeta } from "@/lib/languages/types";
import { Latin } from "./latin";
import { useLocale } from "./locale-provider";

export type ViewMode = "grid" | "list";

export function LanguageCard({ language, view }: { language: LanguageMeta; view: ViewMode }) {
  const { locale, t } = useLocale();
  const counts = getContentCounts(getLanguageContent(language.slug));
  const forms = unitForms[locale];

  return (
    <article className={`lx-card lx-card-${view}`}>
      <span className={`lx-badge lx-tone-${language.tone}`} aria-hidden="true">
        <Latin>{language.symbol}</Latin>
      </span>
      <span className="lx-card-body">
        <span className="lx-card-top">
          <strong className="lx-card-title">
            <Latin>{language.name}</Latin>
          </strong>
          <span className="lx-tag">{t.categories[language.category]}</span>
        </span>
        <span className={`lx-status${counts.hasContent ? " is-ready" : ""}`}>
          <span className="lx-dot" aria-hidden="true" />
          {counts.hasContent ? t.status.ready : t.status.pending}
        </span>
        <span className="lx-card-meta">
          <span>{plural(locale, counts.lessons, forms.lessons)}</span>
          <span>{plural(locale, counts.exercises, forms.exercises)}</span>
        </span>
      </span>
    </article>
  );
}
