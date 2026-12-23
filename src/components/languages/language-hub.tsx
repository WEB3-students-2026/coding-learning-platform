"use client";

import { useId, useMemo, useRef, useState } from "react";
import { LayoutGrid, Languages as LanguagesIcon, List, Search, SearchX, X } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { format } from "@/lib/languages/format";
import { CATEGORY_IDS, LANGUAGES, SECTION_IDS } from "@/lib/languages/languages";
import { MAX_QUERY_LENGTH, matchesQuery, sanitizeQuery } from "@/lib/languages/search";
import type { CategoryId } from "@/lib/languages/types";
import { LanguageCard, type ViewMode } from "./language-card";
import { Latin } from "./latin";
import { LocaleSwitcher } from "./locale-switcher";
import { useLocale } from "./locale-provider";

type CategoryFilter = "all" | CategoryId;
const CATEGORY_FILTERS: readonly CategoryFilter[] = ["all", ...CATEGORY_IDS];

// الأشرطة الزخرفية في الهيرو (تكرار لألوان الباليت، لا تحمل معنى).
const PILL_SYMBOLS = ["PHP", "SQL", "</>", "{ }", "JS", "C#"];

export function LanguageHub() {
  const { locale, dir, t } = useLocale();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [view, setView] = useState<ViewMode>("grid");
  const searchRef = useRef<HTMLInputElement>(null);
  const searchId = useId();

  const searchMatches = useMemo(() => LANGUAGES.filter((language) => matchesQuery(language, query)), [query]);
  const visible = useMemo(
    () => (category === "all" ? searchMatches : searchMatches.filter((language) => language.category === category)),
    [searchMatches, category],
  );
  const counts: Record<CategoryFilter, number> = {
    all: searchMatches.length,
    web: searchMatches.filter((language) => language.category === "web").length,
    data: searchMatches.filter((language) => language.category === "data").length,
    general: searchMatches.filter((language) => language.category === "general").length,
  };

  function resetFilters() {
    setQuery("");
    setCategory("all");
    searchRef.current?.focus();
  }

  return (
    <AppShell active="languages" title={t.hub.shellTitle}>
      <div className="lx-page lx-hub" lang={locale} dir={dir}>
        <header className="lx-hero lx-hero-hub">
          <div className="lx-hero-top">
            <p className="lx-eyebrow">
              <LanguagesIcon size={16} aria-hidden="true" />
              {t.hub.eyebrow}
            </p>
            <LocaleSwitcher tone="dark" />
          </div>
          <div className="lx-hero-body">
            <div className="lx-hero-copy">
              <h1 id="lx-page-title" tabIndex={-1}>
                {t.hub.title}
              </h1>
              <p className="lx-hero-sub">{t.hub.subtitle}</p>
              <ul className="lx-stats">
                <li>
                  <strong>{LANGUAGES.length}</strong>
                  <span>{t.hub.statLanguages}</span>
                </li>
                <li>
                  <strong>{CATEGORY_IDS.length}</strong>
                  <span>{t.hub.statCategories}</span>
                </li>
                <li>
                  <strong>{SECTION_IDS.length}</strong>
                  <span>{t.hub.statSections}</span>
                </li>
              </ul>
            </div>
            <div className="lx-pills" aria-hidden="true">
              {PILL_SYMBOLS.map((symbol, index) => (
                <span className={`lx-pill lx-pill-${index + 1}`} key={symbol}>
                  <Latin>{symbol}</Latin>
                </span>
              ))}
            </div>
          </div>
        </header>

        <section className="lx-toolbar" aria-label={t.hub.searchLabel}>
          <form
            className="lx-toolbar-row"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="lx-search">
              <label className="lx-sr-only" htmlFor={searchId}>
                {t.hub.searchLabel}
              </label>
              <Search size={18} aria-hidden="true" />
              <input
                ref={searchRef}
                id={searchId}
                type="search"
                value={query}
                maxLength={MAX_QUERY_LENGTH}
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="search"
                placeholder={t.hub.searchPlaceholder}
                onChange={(event) => setQuery(sanitizeQuery(event.target.value))}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && query) {
                    event.preventDefault();
                    setQuery("");
                  }
                }}
              />
              {query ? (
                <button
                  type="button"
                  className="lx-search-clear"
                  aria-label={t.hub.clearSearch}
                  title={t.hub.clearSearch}
                  onClick={() => {
                    setQuery("");
                    searchRef.current?.focus();
                  }}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <div className="lx-seg" role="group" aria-label={t.hub.viewLabel}>
              <button
                type="button"
                aria-pressed={view === "grid"}
                aria-label={t.hub.gridView}
                title={t.hub.gridView}
                onClick={() => setView("grid")}
              >
                <LayoutGrid size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-pressed={view === "list"}
                aria-label={t.hub.listView}
                title={t.hub.listView}
                onClick={() => setView("list")}
              >
                <List size={18} aria-hidden="true" />
              </button>
            </div>
          </form>

          <div className="lx-toolbar-row lx-toolbar-filters">
            <div className="lx-chip-row" role="group" aria-label={t.hub.categoryLabel}>
              {CATEGORY_FILTERS.map((id) => (
                <button
                  key={id}
                  type="button"
                  className="lx-chip"
                  aria-pressed={category === id}
                  onClick={() => setCategory(id)}
                >
                  {t.categories[id]}
                  <span className="lx-chip-count">{counts[id]}</span>
                </button>
              ))}
            </div>
            <p className="lx-list-status" role="status" aria-live="polite">
              {format(t.hub.resultsCount, { count: visible.length, total: LANGUAGES.length })}
            </p>
          </div>
        </section>

        {visible.length > 0 ? (
          <ul className={`lx-grid lx-grid-${view}`} aria-label={t.hub.listLabel}>
            {visible.map((language) => (
              <li key={language.slug}>
                <LanguageCard language={language} view={view} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="lx-empty">
            <span className="lx-empty-icon">
              <SearchX size={26} aria-hidden="true" />
            </span>
            <p className="lx-empty-title">{t.hub.noResultsTitle}</p>
            <p className="lx-empty-text">{t.hub.noResultsText}</p>
            <button type="button" className="lx-btn lx-btn-primary" onClick={resetFilters}>
              {t.hub.resetFilters}
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
