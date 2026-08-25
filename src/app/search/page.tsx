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
      <PageHeader title={t("search.title")} subtitle={t("search.subtitle")} />

      <Card className="animate-rise">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 20 20" fill="none" className="text-muted size-5 shrink-0" aria-hidden>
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
            className="h-10 w-full bg-transparent text-base outline-none"
          />
          {query ? (
            <span className="text-muted shrink-0 text-xs">
              {results.length} {t("search.resultCount")}
            </span>
          ) : null}
        </div>

        <div className="hairline mt-3 flex flex-wrap items-center gap-1.5 border-t pt-3">
          <button
            onClick={() => setOntologyFilter(undefined)}
            className={cn(
              "hairline rounded-full border px-2.5 py-1 text-xs transition-colors",
              !ontologyFilter
                ? "border-transparent bg-brand-600 text-white"
                : "hover:bg-[var(--surface-muted)]",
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
                  "hairline inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors",
                  o.id === ontologyFilter
                    ? "border-transparent bg-brand-600 text-white"
                    : "hover:bg-[var(--surface-muted)]",
                )}
              >
                <Dot color={o.id === ontologyFilter ? "#ffffff" : o.accent} />
                {o.id}
              </button>
            ))}
        </div>
      </Card>

      {!query ? (
        <div className="mt-4 space-y-3">
          <p className="text-muted text-xs">{t("search.hint")}</p>
          <div className="flex flex-wrap gap-2">
            {examples.map((ex) => (
              <button
                key={ex}
                onClick={() => setQuery(ex)}
                className="hairline surface rounded-full px-3 py-1.5 text-xs hover:bg-[var(--surface-muted)]"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      ) : results.length === 0 ? (
        <div className="mt-4">
          <EmptyState title={t("common.noResults")} hint={t("search.hint")} />
        </div>
      ) : (
        <ul className="mt-4 space-y-2">
          {results.map(({ term, score, matchedOn }) => {
            const ont = ontologyById(term.ontology);
            return (
              <li key={term.id}>
                <Link
                  href={termHref(term.id, term.ontology)}
                  className="surface animate-rise block rounded-xl p-4 transition-shadow hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {ont ? <Dot color={ont.accent} /> : null}
                    <span className="text-sm font-semibold">{tx(term.label)}</span>
                    <code className="text-muted font-mono text-[11px]">{term.id}</code>
                    <Badge tone="muted">{term.ontology}</Badge>
                    <CurationBadge curation={term.curation} />
                    <span className="text-muted ml-auto font-mono text-[11px] tabular-nums">
                      {score.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-muted mt-1.5 line-clamp-2 text-xs leading-relaxed">
                    {tx(term.definition)}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                    <span className="text-muted">
                      {t("search.matchedOn")}:{" "}
                      <code className="font-mono">{matchedOn}</code>
                    </span>
                    <span className="text-muted">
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
