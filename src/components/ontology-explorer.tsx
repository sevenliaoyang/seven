"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ontologies, ontologyById } from "@/lib/data/ontologies";
import { ancestorPath, childrenOf, rootsOf, termById, termsOf } from "@/lib/data/terms";
import { mappingRecords } from "@/lib/data/mappings";
import { useI18n } from "@/lib/i18n";
import { termHref } from "@/lib/slug";
import type { Term } from "@/lib/types";
import {
  Badge,
  Button,
  Card,
  Dot,
  EmptyState,
  KeyValue,
  PageHeader,
  SectionHeader,
  cn,
} from "@/components/ui";
import { CurationBadge, DecisionBadge, LicenseBadge, StatusBadge } from "@/components/labels";

function TreeNode({
  term,
  depth,
  expanded,
  onToggle,
  selectedId,
  accent,
}: {
  term: Term;
  depth: number;
  expanded: Set<string>;
  onToggle: (id: string) => void;
  selectedId?: string;
  accent: string;
}) {
  const { tx, formatNumber } = useI18n();
  const children = childrenOf(term.id);
  const isOpen = expanded.has(term.id);
  const isSelected = term.id === selectedId;

  return (
    <li>
      <div
        className={cn(
          "group flex items-center gap-1 rounded-lg pr-2 transition-colors",
          isSelected
            ? "bg-brand-50 ring-brand-200 ring-1 ring-inset dark:bg-brand-500/15 dark:ring-brand-400/25"
            : "hover:bg-[var(--surface-muted)]",
        )}
        style={{ paddingLeft: depth * 16 + 2 }}
      >
        {children.length > 0 ? (
          <button
            onClick={() => onToggle(term.id)}
            aria-label={isOpen ? "collapse" : "expand"}
            aria-expanded={isOpen}
            className="text-muted focus-ring grid size-5 shrink-0 place-items-center rounded text-[10px]"
          >
            {isOpen ? "▾" : "▸"}
          </button>
        ) : (
          <span className="grid size-5 shrink-0 place-items-center">
            <Dot color={accent} />
          </span>
        )}
        <Link
          href={termHref(term.id, term.ontology)}
          className={cn(
            "focus-ring min-w-0 flex-1 truncate py-1.5 text-[13px]",
            isSelected ? "text-brand-700 dark:text-brand-200 font-medium" : "",
          )}
          title={`${tx(term.label)} · ${term.id}`}
        >
          {tx(term.label)}
        </Link>
        {term.usage > 0 ? (
          <span className="text-muted shrink-0 font-mono text-[10px] tabular-nums opacity-0 transition-opacity group-hover:opacity-100">
            {formatNumber(term.usage)}
          </span>
        ) : null}
      </div>
      {isOpen && children.length > 0 ? (
        <ul>
          {children.map((child) => (
            <TreeNode
              key={child.id}
              term={child}
              depth={depth + 1}
              expanded={expanded}
              onToggle={onToggle}
              selectedId={selectedId}
              accent={accent}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function OntologyExplorer({
  ontologyId,
  selectedTermId,
}: {
  ontologyId: string;
  selectedTermId?: string;
}) {
  const { t, tx, locale, formatNumber } = useI18n();
  const router = useRouter();
  const ontology = ontologyById(ontologyId);
  const roots = useMemo(() => rootsOf(ontologyId), [ontologyId]);
  const allIds = useMemo(() => termsOf(ontologyId).map((x) => x.id), [ontologyId]);

  // Roots and the path to the selected term open by default; `overrides` records
  // the reviewer's explicit expand/collapse choices on top of that.
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const expanded = useMemo(() => {
    const next = new Set<string>(roots.map((r) => r.id));
    if (selectedTermId) ancestorPath(selectedTermId).forEach((id) => next.add(id));
    for (const [id, open] of Object.entries(overrides)) {
      if (open) next.add(id);
      else next.delete(id);
    }
    return next;
  }, [roots, selectedTermId, overrides]);

  const toggle = (id: string) => setOverrides((prev) => ({ ...prev, [id]: !expanded.has(id) }));

  const setAll = (open: boolean) =>
    setOverrides(Object.fromEntries(allIds.map((id) => [id, open])));

  const selected = selectedTermId ? termById.get(selectedTermId) : undefined;
  const relatedMappings = selected
    ? mappingRecords.filter((r) => r.candidates.some((c) => c.termId === selected.id))
    : [];
  const otherLocale = locale === "zh" ? "en" : "zh";

  if (!ontology) return <EmptyState title={t("common.noResults")} />;

  return (
    <>
      <PageHeader
        eyebrow={`${ontology.id} · ${tx(ontology.domain)}`}
        title={tx(ontology.name)}
        subtitle={tx(ontology.description)}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={ontology.status} />
            <LicenseBadge tier={ontology.licenseTier} />
            <Badge tone="muted">
              v{ontology.version} · {formatNumber(ontology.termCount)} {t("common.terms")}
            </Badge>
          </div>
        }
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {ontologies
          .filter((o) => o.termCount > 0)
          .map((o) => (
            <Link
              key={o.id}
              href={`/ontologies/${o.id}`}
              className={cn(
                "hairline focus-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                o.id === ontologyId
                  ? "border-transparent bg-brand-600 text-white shadow-[0_1px_2px_rgba(6,130,100,.4)]"
                  : "surface hover:border-[var(--border-strong)]",
              )}
            >
              <Dot color={o.id === ontologyId ? "#ffffff" : o.accent} />
              {o.id}
            </Link>
          ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(280px,380px)_1fr]">
        <Card padded={false} className="animate-rise sticky top-20 self-start overflow-hidden">
          <div
            className="hairline flex items-center justify-between gap-2 border-b px-4 py-3"
            style={{ backgroundColor: "var(--surface-sunken)" }}
          >
            <h2 className="text-[13px] font-semibold">{t("ontologies.browserTitle")}</h2>
            <div className="flex gap-1">
              <Button size="sm" variant="ghost" onClick={() => setAll(true)}>
                {t("action.expandAll")}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setAll(false)}>
                {t("action.collapseAll")}
              </Button>
            </div>
          </div>
          <div className="scrollbar-slim max-h-[560px] overflow-y-auto p-2">
            <ul>
              {roots.map((root) => (
                <TreeNode
                  key={root.id}
                  term={root}
                  depth={0}
                  expanded={expanded}
                  onToggle={toggle}
                  selectedId={selectedTermId}
                  accent={ontology.accent}
                />
              ))}
            </ul>
          </div>
        </Card>

        <div className="space-y-5">
          {!selected ? (
            <Card>
              <EmptyState title={t("common.selectTerm")} hint={t("search.hint")} />
            </Card>
          ) : (
            <>
              <Card className="animate-rise">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-[22px] font-semibold">{tx(selected.label)}</h2>
                      <CurationBadge curation={selected.curation} />
                    </div>
                    <p className="text-muted mt-1 text-sm">{selected.label[otherLocale]}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <code
                      className="hairline rounded-lg border px-2.5 py-1.5 font-mono text-xs"
                      style={{ backgroundColor: "var(--surface-sunken)" }}
                    >
                      {selected.id}
                    </code>
                    <Button
                      size="sm"
                      onClick={() => {
                        void navigator.clipboard?.writeText(selected.id);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1500);
                      }}
                    >
                      {copied ? t("action.copied") : t("action.copy")}
                    </Button>
                  </div>
                </div>

                <dl className="hairline mt-4 divide-y border-t pt-2">
                  <KeyValue label={t("common.definition")}>{tx(selected.definition)}</KeyValue>
                  <KeyValue label={t("common.synonyms")}>
                    {selected.synonyms[locale].length + selected.synonyms[otherLocale].length ===
                    0 ? (
                      <span className="text-muted">{t("common.none")}</span>
                    ) : (
                      <span className="flex flex-wrap gap-1.5">
                        {selected.synonyms[locale].map((s) => (
                          <Badge key={s} tone="brand">
                            {s}
                          </Badge>
                        ))}
                        {selected.synonyms[otherLocale].map((s) => (
                          <Badge key={s} tone="muted">
                            {s}
                          </Badge>
                        ))}
                      </span>
                    )}
                  </KeyValue>
                  <KeyValue label={t("common.xrefs")}>
                    {selected.xrefs.length === 0 ? (
                      <span className="text-muted">{t("common.none")}</span>
                    ) : (
                      <span className="flex flex-wrap gap-1.5">
                        {selected.xrefs.map((x) => (
                          <code
                            key={x}
                            className="hairline rounded border px-1.5 py-0.5 font-mono text-[11px]"
                          >
                            {x}
                          </code>
                        ))}
                      </span>
                    )}
                  </KeyValue>
                  <KeyValue label={t("common.usage30d")}>
                    <span className="font-mono tabular-nums">{formatNumber(selected.usage)}</span>
                  </KeyValue>
                </dl>
              </Card>

              <div className="grid gap-5 md:grid-cols-2">
                <Card>
                  <SectionHeader title={t("common.parents")} />
                  {selected.parents.length === 0 ? (
                    <p className="text-muted text-xs">{t("common.none")}</p>
                  ) : (
                    <ul className="space-y-1.5">
                      {selected.parents.map((p) => {
                        const parent = termById.get(p);
                        if (!parent) return null;
                        return (
                          <li key={p}>
                            <Link
                              href={termHref(parent.id, parent.ontology)}
                              className="hairline flex items-center gap-2 rounded-xl border px-3 py-2 text-[13px] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
                            >
                              <span className="truncate">{tx(parent.label)}</span>
                              <code className="text-muted ml-auto shrink-0 font-mono text-[10px]">
                                {parent.id}
                              </code>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </Card>

                <Card>
                  <SectionHeader title={t("common.children")} />
                  {childrenOf(selected.id).length === 0 ? (
                    <p className="text-muted text-xs">{t("common.none")}</p>
                  ) : (
                    <ul className="space-y-1.5">
                      {childrenOf(selected.id).map((c) => (
                        <li key={c.id}>
                          <button
                            onClick={() => router.push(termHref(c.id, c.ontology))}
                            className="hairline flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-[13px] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
                          >
                            <span className="truncate">{tx(c.label)}</span>
                            <code className="text-muted ml-auto shrink-0 font-mono text-[10px]">
                              {c.id}
                            </code>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </div>

              {relatedMappings.length > 0 ? (
                <Card>
                  <SectionHeader
                    title={t("mapping.queue")}
                    hint={`${relatedMappings.length} ${t("search.resultCount")}`}
                  />
                  <ul className="divide-y" style={{ borderColor: "var(--border)" }}>
                    {relatedMappings.map((r) => (
                      <li key={r.id} className="flex flex-wrap items-center gap-2 py-2 text-sm">
                        <code className="text-muted font-mono text-[11px]">{r.id}</code>
                        <span className="min-w-0 flex-1 truncate">{r.raw}</span>
                        <span className="text-muted text-[11px]">{tx(r.sourceSystem)}</span>
                        <DecisionBadge decision={r.decision} />
                      </li>
                    ))}
                  </ul>
                </Card>
              ) : null}
            </>
          )}
        </div>
      </div>
    </>
  );
}
