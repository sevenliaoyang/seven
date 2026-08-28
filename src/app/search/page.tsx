"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ontologies, ontologyById } from "@/lib/data/ontologies";
import { searchTerms } from "@/lib/data/terms";
import { useI18n } from "@/lib/i18n";
import { termHref } from "@/lib/slug";
import { Badge, Card, Dot, EmptyState, PageHeader, cn } from "@/components/ui";
import { CurationBadge } from "@/components/labels";

const examples = ["帕金森", "metformin", "T2DM", "MONDO:0005148", "DrugBank:DB00331"];

export default function SearchPage() {
  const { t, tx, locale, formatNumber } = useI18n();
  const [query, setQuery] = useState("");
  const [ontologyFilter, setOntologyFilter] = useState<string | undefined>();

  const results = useMemo(
    () => searchTerms(query, locale, ontologyFilter),
    [query, locale, ontologyFilter],
  );

  return (
    <>
      <PageHeader
        eyebrow={t("nav.groupCore")}
        title={t("search.title")}
        subtitle={t("search.subtitle")}
      />

      <Card className="animate-rise">
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className="text-brand-500 size-5 shrink-0"
            aria-hidden
          >
            <path
              d="M8.5 14a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM13 13l4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search.placeholder")}
            className="h-11 w-full bg-transparent text-[17px] outline-none placeholder:text-[var(--text-muted)]"
          />
          {query ? (
            <Badge tone="brand" className="shrink-0">
              {results.length} {t("search.resultCount")}
            </Badge>
          ) : null}
        </div>

        <div className="hairline mt-4 flex flex-wrap items-center gap-2 border-t pt-4">
          <button
            onClick={() => setOntologyFilter(undefined)}
            className={cn(
              "hairline focus-ring rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
              !ontologyFilter
                ? "border-transparent bg-brand-600 text-white shadow-[0_1px_2px_rgba(6,130,100,.4)]"
                : "hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]",
            )}
          >
            {t("search.allOntologies")}
          </button>
          {ontologies
            .filter((o) => o.termCount > 0)
            .map((o) => (
              <button
                key={o.id}
                onClick={() => setOntologyFilter(o.id === ontologyFilter ? undefined : o.id)}
                className={cn(
                  "hairline focus-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  o.id === ontologyFilter
                    ? "border-transparent bg-brand-600 text-white shadow-[0_1px_2px_rgba(6,130,100,.4)]"
                    : "hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]",
                )}
              >
                <Dot color={o.id === ontologyFilter ? "#ffffff" : o.accent} />
                {o.id}
              </button>
            ))}
        </div>
      </Card>

      {!query ? (
        <div className="mt-6">
          <p className="text-muted mb-3 text-[11px] font-semibold tracking-[0.1em] uppercase">
            {t("search.hint")}
          </p>
          <div className="flex flex-wrap gap-2">
            {examples.map((ex) => (
              <button
                key={ex}
                onClick={() => setQuery(ex)}
                className="surface lift focus-ring rounded-full px-3.5 py-2 font-mono text-xs"
              >
                {ex}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {ontologies
              .filter((o) => o.termCount > 0)
              .slice(0, 3)
              .map((o) => (
                <Link
                  key={o.id}
                  href={`/ontologies/${o.id}`}
                  className="surface lift rounded-[18px] p-5"
                >
                  <div className="flex items-center gap-2">
                    <Dot color={o.accent} />
                    <span className="text-sm font-semibold">{tx(o.name)}</span>
                  </div>
                  <p className="text-muted mt-2 line-clamp-2 text-xs leading-relaxed">
                    {tx(o.description)}
                  </p>
                  <p className="text-muted mt-3 font-mono text-[11px] tabular-nums">
                    {formatNumber(o.termCount)} · v{o.version}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      ) : results.length === 0 ? (
        <div className="mt-6">
          <EmptyState title={t("common.noResults")} hint={t("search.hint")} />
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {results.map(({ term, score, matchedOn }) => {
            const ont = ontologyById(term.ontology);
            return (
              <li key={term.id}>
                <Link
                  href={termHref(term.id, term.ontology)}
                  className="surface lift animate-rise block rounded-[18px] p-5"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    {ont ? <Dot color={ont.accent} /> : null}
                    <span className="text-[15px] font-semibold">{tx(term.label)}</span>
                    <code className="text-muted font-mono text-[11px]">{term.id}</code>
                    <Badge tone="muted">{term.ontology}</Badge>
                    <CurationBadge curation={term.curation} />
                    <span className="ml-auto flex shrink-0 items-center gap-2">
                      <span className="text-muted text-[10px] font-semibold tracking-[0.1em] uppercase">
                        {t("common.confidence")}
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums">
                        {score.toFixed(2)}
                      </span>
                    </span>
                  </div>
                  <p className="text-muted mt-2 line-clamp-2 text-[13px] leading-relaxed">
                    {tx(term.definition)}
                  </p>
                  <div className="hairline mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t pt-3 text-[11px]">
                    <span className="text-muted">
                      {t("search.matchedOn")}:{" "}
                      <code className="text-brand-700 dark:text-brand-300 font-mono">
                        {matchedOn}
                      </code>
                    </span>
                    <span className="text-muted tabular-nums">
                      {t("common.usage30d")}: {formatNumber(term.usage)}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
