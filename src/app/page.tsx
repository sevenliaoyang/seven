"use client";

import Link from "next/link";
import { ontologies } from "@/lib/data/ontologies";
import { auditEvents, mappingRecords, methodMix, throughputSeries } from "@/lib/data/mappings";
import { termById } from "@/lib/data/terms";
import { useI18n } from "@/lib/i18n";
import { termHref } from "@/lib/slug";
import {
  Badge,
  Card,
  Donut,
  Dot,
  Meter,
  PageHeader,
  SectionHeader,
  Sparkline,
  StatTile,
} from "@/components/ui";
import { DecisionBadge, MethodBadge, StatusBadge, methodColor } from "@/components/labels";

export default function OverviewPage() {
  const { t, tx, formatNumber, formatDateTime } = useI18n();

  const reviewQueue = mappingRecords.filter((r) => r.decision === "needs_review");
  const autoRate =
    mappingRecords.filter((r) => r.decision === "auto_accepted").length / mappingRecords.length;
  const hosted = ontologies.filter((o) => o.status !== "license_required").length;

  return (
    <>
      <PageHeader
        eyebrow={t("nav.groupCore")}
        title={t("overview.title")}
        subtitle={t("overview.subtitle")}
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile
          label={t("overview.kpi.rows")}
          value={formatNumber(throughputSeries.at(-1) ?? 0)}
          delta={{ value: "17.5%", positive: true }}
          hint="JOB-5521 · 08:00 UTC"
        />
        <StatTile
          label={t("overview.kpi.autoRate")}
          value={`${Math.round(autoRate * 100)}%`}
          delta={{ value: "2.1pp", positive: true }}
          hint={`${t("mapping.autoThreshold")} 0.85`}
        />
        <StatTile
          label={t("overview.kpi.backlog")}
          value={formatNumber(reviewQueue.length)}
          delta={{ value: "3", positive: false }}
          hint="SLA 24h"
        />
        <StatTile
          label={t("overview.kpi.ontologies")}
          value={`${hosted} ${t("common.of")} ${ontologies.length}`}
          hint={t("status.license_required")}
        />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <SectionHeader
            title={t("overview.throughput")}
            hint={`${formatNumber(throughputSeries.reduce((a, b) => a + b, 0))} ${t("common.terms")}`}
            action={
              <span className="text-muted flex items-center gap-1.5 text-[11px]">
                <span className="bg-brand-500 size-1.5 rounded-full" />
                {t("common.terms")} / day
              </span>
            }
          />
          <Sparkline values={throughputSeries} height={132} />
          <div className="text-muted mt-3 flex justify-between font-mono text-[10px] tabular-nums">
            <span>08-11</span>
            <span>08-18</span>
            <span>08-24</span>
          </div>
        </Card>

        <Card>
          <SectionHeader title={t("overview.methodMix")} />
          <div className="flex items-center gap-6">
            <Donut
              size={128}
              centerValue={`${Math.round((methodMix[0]?.share ?? 0) * 100)}%`}
              centerLabel={t(`method.${methodMix[0]?.method}`)}
              slices={methodMix.map((m) => ({
                label: m.method,
                value: m.share,
                color: methodColor[m.method],
              }))}
            />
            <ul className="min-w-0 flex-1 space-y-2.5">
              {methodMix.map((m) => (
                <li key={m.method} className="flex items-center gap-2.5 text-xs">
                  <Dot color={methodColor[m.method]} />
                  <span className="flex-1 truncate">{t(`method.${m.method}`)}</span>
                  <span className="font-mono text-[11px] font-medium tabular-nums">
                    {Math.round(m.share * 100)}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <Card>
          <SectionHeader
            title={t("overview.coverage")}
            action={
              <Link
                href="/ontologies"
                className="text-brand-600 dark:text-brand-300 text-xs font-medium hover:underline"
              >
                {t("action.viewAll")} →
              </Link>
            }
          />
          <ul className="space-y-4">
            {ontologies.map((o) => (
              <li key={o.id}>
                <div className="mb-1.5 flex items-center gap-2 text-xs">
                  <Dot color={o.accent} />
                  <Link
                    href={`/ontologies/${o.id}`}
                    className="truncate font-medium hover:underline"
                  >
                    {tx(o.name)}
                  </Link>
                  <span className="ml-auto shrink-0">
                    <StatusBadge status={o.status} />
                  </span>
                </div>
                <Meter
                  value={o.coverage}
                  tone={o.coverage > 0.8 ? "brand" : o.coverage > 0.6 ? "accent" : "warn"}
                />
              </li>
            ))}
          </ul>
          <p className="text-muted hairline mt-5 border-t pt-4 text-[11px] leading-relaxed">
            {t("overview.licenseNotice")}
          </p>
        </Card>

        <Card className="xl:col-span-2">
          <SectionHeader
            title={t("overview.reviewQueue")}
            action={
              <Link
                href="/mapping"
                className="text-brand-600 dark:text-brand-300 text-xs font-medium hover:underline"
              >
                {t("nav.mapping")} →
              </Link>
            }
          />
          <ul className="-mx-2 divide-y" style={{ borderColor: "var(--border)" }}>
            {reviewQueue.slice(0, 5).map((r) => {
              const top = r.candidates[0];
              const term = termById.get(top.termId);
              return (
                <li
                  key={r.id}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-lg px-2 py-3 transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <span className="font-mono text-[11px] text-muted tabular-nums">{r.id}</span>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium">{r.raw}</span>
                  <MethodBadge method={top.method} />
                  <span className="font-mono text-xs tabular-nums">{top.score.toFixed(2)}</span>
                  {term ? (
                    <Link
                      href={termHref(term.id, term.ontology)}
                      className="text-brand-600 dark:text-brand-300 truncate text-xs hover:underline"
                    >
                      {tx(term.label)}
                    </Link>
                  ) : null}
                  <DecisionBadge decision={r.decision} />
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <Card className="mt-5">
        <SectionHeader
          title={t("overview.activity")}
          action={
            <Link
              href="/governance"
              className="text-brand-600 dark:text-brand-300 text-xs font-medium hover:underline"
            >
              {t("nav.governance")} →
            </Link>
          }
        />
        <ul className="relative space-y-4 pl-5">
          <span
            aria-hidden
            className="absolute top-1.5 bottom-1.5 left-[5px] w-px"
            style={{ backgroundColor: "var(--border)" }}
          />
          {auditEvents.slice(0, 5).map((e) => (
            <li key={e.id} className="relative flex items-start gap-3 text-sm">
              <span
                aria-hidden
                className="bg-brand-400 absolute top-2 -left-5 size-[7px] rounded-full ring-3"
                style={{ boxShadow: "0 0 0 3px var(--surface-raised)" }}
              />
              <span className="text-muted w-24 shrink-0 font-mono text-[11px] leading-5 tabular-nums">
                {formatDateTime(e.at)}
              </span>
              <span className="min-w-0 flex-1 leading-5">{tx(e.action)}</span>
              <Badge tone="muted">{e.actor}</Badge>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
