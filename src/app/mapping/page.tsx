"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { mappingRecords } from "@/lib/data/mappings";
import { termById } from "@/lib/data/terms";
import { useI18n } from "@/lib/i18n";
import { normalizeText, sampleBatch, type NormalizationResult } from "@/lib/normalize";
import { termHref } from "@/lib/slug";
import type { MappingDecision, MappingRecord } from "@/lib/types";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Meter,
  PageHeader,
  SectionHeader,
  Segmented,
  StatTile,
  cn,
} from "@/components/ui";
import { DecisionBadge, MethodBadge } from "@/components/labels";

type QueueFilter = MappingDecision | "all";

export default function MappingPage() {
  const { t, tx, formatNumber, formatDateTime } = useI18n();

  const [threshold, setThreshold] = useState(0.85);
  const [input, setInput] = useState(sampleBatch);
  const [batch, setBatch] = useState<NormalizationResult[] | null>(null);
  const [running, setRunning] = useState(false);

  const [records, setRecords] = useState<MappingRecord[]>(mappingRecords);
  const [selectedCandidate, setSelectedCandidate] = useState<Record<string, string>>({});
  const [filter, setFilter] = useState<QueueFilter>("needs_review");
  const [toast, setToast] = useState<string | null>(null);

  const run = () => {
    setRunning(true);
    const lines = input
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    setTimeout(() => {
      setBatch(lines.map((line) => normalizeText(line)));
      setRunning(false);
    }, 350);
  };

  const batchStats = useMemo(() => {
    if (!batch) return null;
    let auto = 0;
    let review = 0;
    let unresolved = 0;
    for (const row of batch) {
      const top = row.candidates[0];
      if (!top) unresolved += 1;
      else if (top.score >= threshold) auto += 1;
      else review += 1;
    }
    return { auto, review, unresolved, total: batch.length };
  }, [batch, threshold]);

  const filtered = records.filter((r) => filter === "all" || r.decision === filter);

  const decide = (record: MappingRecord, decision: "accepted" | "rejected") => {
    setRecords((prev) =>
      prev.map((r) => (r.id === record.id ? { ...r, decision, reviewer: "l.zhou" } : r)),
    );
    setToast(`${record.id} · ${t(`decision.${decision}`)} — ${t("mapping.decidedToast")}`);
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <>
      <PageHeader
        title={t("mapping.title")}
        subtitle={t("mapping.subtitle")}
        action={
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setRecords(mappingRecords);
              setBatch(null);
              setInput(sampleBatch);
              setSelectedCandidate({});
            }}
          >
            {t("action.reset")}
          </Button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="animate-rise">
          <SectionHeader title={t("mapping.inputTitle")} hint={t("mapping.inputHint")} />
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={8}
            spellCheck={false}
            className="hairline scrollbar-slim focus-ring w-full resize-y rounded-xl border p-3 font-mono text-xs leading-relaxed outline-none"
            style={{ backgroundColor: "var(--surface-muted)" }}
          />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={run} disabled={running}>
              {running ? t("action.running") : t("action.runNormalization")}
            </Button>
            <span className="text-muted text-xs">
              {input.split("\n").filter((l) => l.trim()).length} {t("common.terms")}
            </span>
          </div>
        </Card>

        <Card className="animate-rise">
          <SectionHeader title={t("mapping.autoThreshold")} hint={t("mapping.thresholdHint")} />
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0.5}
              max={0.99}
              step={0.01}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="accent-brand-600 w-full"
              aria-label={t("mapping.autoThreshold")}
            />
            <span className="w-10 shrink-0 text-right font-mono text-sm tabular-nums">
              {threshold.toFixed(2)}
            </span>
          </div>

          {batchStats ? (
            <dl className="mt-5 space-y-3 text-xs">
              <div>
                <div className="mb-1 flex justify-between">
                  <dt>{t("decision.auto_accepted")}</dt>
                  <dd className="font-mono tabular-nums">
                    {batchStats.auto}/{batchStats.total}
                  </dd>
                </div>
                <Meter value={batchStats.auto / batchStats.total} />
              </div>
              <div>
                <div className="mb-1 flex justify-between">
                  <dt>{t("decision.needs_review")}</dt>
                  <dd className="font-mono tabular-nums">
                    {batchStats.review}/{batchStats.total}
                  </dd>
                </div>
                <Meter value={batchStats.review / batchStats.total} tone="warn" />
              </div>
              <div>
                <div className="mb-1 flex justify-between">
                  <dt>{t("mapping.unresolved")}</dt>
                  <dd className="font-mono tabular-nums">
                    {batchStats.unresolved}/{batchStats.total}
                  </dd>
                </div>
                <Meter value={batchStats.unresolved / batchStats.total} tone="danger" />
              </div>
            </dl>
          ) : (
            <p className="text-muted mt-5 text-xs leading-relaxed">{t("mapping.inputHint")}</p>
          )}
        </Card>
      </div>

      {batch ? (
        <Card className="animate-rise mt-4" padded={false}>
          <div className="hairline flex items-center justify-between border-b px-5 py-3.5">
            <h2 className="text-sm font-semibold">{t("mapping.batchResult")}</h2>
            <Badge tone="muted">JOB-5522 · {formatNumber(batch.length)}</Badge>
          </div>
          <div className="scrollbar-slim overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-muted text-left text-[11px]">
                  <th className="px-5 py-2 font-medium">{t("mapping.inputTitle")}</th>
                  <th className="px-3 py-2 font-medium">{t("mapping.selectedTarget")}</th>
                  <th className="px-3 py-2 font-medium">{t("common.method")}</th>
                  <th className="px-3 py-2 font-medium">{t("common.confidence")}</th>
                  <th className="px-5 py-2 font-medium">{t("mapping.queue")}</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: "var(--border)" }}>
                {batch.map((row) => {
                  const top = row.candidates[0];
                  const decision: MappingDecision = !top
                    ? "rejected"
                    : top.score >= threshold
                      ? "auto_accepted"
                      : "needs_review";
                  return (
                    <tr key={row.raw} className="hover:bg-[var(--surface-muted)]">
                      <td className="px-5 py-2.5 font-mono text-xs">{row.raw}</td>
                      <td className="px-3 py-2.5">
                        {top ? (
                          <Link
                            href={termHref(top.term.id, top.term.ontology)}
                            className="hover:underline"
                          >
                            <span className="block">{tx(top.term.label)}</span>
                            <code className="text-muted font-mono text-[11px]">
                              {top.term.id}
                            </code>
                          </Link>
                        ) : (
                          <span className="text-muted text-xs">{t("mapping.unresolved")}</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5">
                        {top ? <MethodBadge method={top.method} /> : "—"}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-xs tabular-nums">
                        {top ? top.score.toFixed(2) : "—"}
                      </td>
                      <td className="px-5 py-2.5">
                        <DecisionBadge decision={decision} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      ) : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatTile
          label={t("decision.needs_review")}
          value={formatNumber(records.filter((r) => r.decision === "needs_review").length)}
        />
        <StatTile
          label={t("decision.accepted")}
          value={formatNumber(
            records.filter((r) => r.decision === "accepted" || r.decision === "auto_accepted")
              .length,
          )}
        />
        <StatTile
          label={t("decision.rejected")}
          value={formatNumber(records.filter((r) => r.decision === "rejected").length)}
        />
      </div>

      <div className="mt-4">
        <SectionHeader
          title={t("mapping.queue")}
          action={
            <Segmented
              value={filter}
              size="sm"
              onChange={setFilter}
              options={[
                { value: "needs_review", label: t("decision.needs_review") },
                { value: "accepted", label: t("decision.accepted") },
                { value: "rejected", label: t("decision.rejected") },
                { value: "all", label: t("mapping.filterAll") },
              ]}
            />
          }
        />

        {filtered.length === 0 ? (
          <EmptyState title={t("common.noResults")} />
        ) : (
          <ul className="space-y-3">
            {filtered.map((record) => {
              const chosen = selectedCandidate[record.id] ?? record.candidates[0]?.termId;
              return (
                <Card key={record.id} className="animate-rise">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <code className="text-muted font-mono text-[11px]">{record.id}</code>
                        <DecisionBadge decision={record.decision} />
                        <Badge tone="muted">{record.targetOntology}</Badge>
                        {record.reviewer ? (
                          <span className="text-muted text-[11px]">
                            {t("common.reviewer")}: {record.reviewer}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-base font-medium">{record.raw}</p>
                      <p className="text-muted mt-1 text-xs">
                        {tx(record.sourceSystem)} · {tx(record.context)} ·{" "}
                        {formatDateTime(record.receivedAt)}
                      </p>
                    </div>
                    {record.decision === "needs_review" ? (
                      <div className="flex gap-2">
                        <Button variant="primary" size="sm" onClick={() => decide(record, "accepted")}>
                          {t("action.accept")}
                        </Button>
                        <Button variant="danger" size="sm" onClick={() => decide(record, "rejected")}>
                          {t("action.reject")}
                        </Button>
                      </div>
                    ) : null}
                  </div>

                  <p className="text-muted mt-4 mb-2 text-[11px] font-semibold tracking-[0.1em] uppercase">
                    {t("mapping.candidates")}
                  </p>
                  <ul className="space-y-2">
                    {record.candidates.map((c) => {
                      const term = termById.get(c.termId);
                      if (!term) return null;
                      const active = c.termId === chosen;
                      return (
                        <li key={c.termId}>
                          <button
                            onClick={() =>
                              setSelectedCandidate((prev) => ({ ...prev, [record.id]: c.termId }))
                            }
                            className={cn(
                              "hairline w-full rounded-xl border p-3 text-left transition-colors",
                              active
                                ? "border-brand-400 bg-brand-50/60 dark:bg-brand-900/25"
                                : "hover:bg-[var(--surface-muted)]",
                            )}
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={cn(
                                  "grid size-4 shrink-0 place-items-center rounded-full border",
                                  active
                                    ? "border-brand-600 bg-brand-600 text-[9px] text-white"
                                    : "hairline",
                                )}
                                aria-hidden
                              >
                                {active ? "✓" : ""}
                              </span>
                              <span className="text-sm font-medium">{tx(term.label)}</span>
                              <Link
                                href={termHref(term.id, term.ontology)}
                                className="text-muted font-mono text-[11px] hover:underline"
                              >
                                {term.id}
                              </Link>
                              <MethodBadge method={c.method} />
                              <span className="ml-auto w-28 shrink-0">
                                <Meter
                                  value={c.score}
                                  tone={c.score >= threshold ? "brand" : "warn"}
                                />
                              </span>
                            </div>
                            <p className="text-muted mt-2 text-xs leading-relaxed">
                              <span className="font-medium">{t("common.rationale")}: </span>
                              {tx(c.rationale)}
                            </p>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              );
            })}
          </ul>
        )}
      </div>

      {toast ? (
        <div
          role="status"
          className="surface animate-rise fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl px-4 py-2.5 text-sm"
        >
          {toast}
        </div>
      ) : null}
    </>
  );
}
