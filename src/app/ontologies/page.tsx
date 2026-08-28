"use client";

import Link from "next/link";
import { ontologies } from "@/lib/data/ontologies";
import { useI18n } from "@/lib/i18n";
import { Badge, Card, Dot, Meter, PageHeader } from "@/components/ui";
import { LicenseBadge, StatusBadge } from "@/components/labels";

export default function OntologiesPage() {
  const { t, tx, formatNumber } = useI18n();

  return (
    <>
      <PageHeader
        eyebrow={t("nav.groupCore")}
        title={t("ontologies.title")}
        subtitle={t("ontologies.subtitle")}
      />

      <div className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-3">
        {ontologies.map((o) => (
          <Card key={o.id} interactive className="animate-rise flex flex-col">
            <div className="flex items-start gap-3">
              <span
                className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl text-[11px] font-bold text-white"
                style={{
                  backgroundColor: o.accent,
                  boxShadow: `0 6px 16px -8px ${o.accent}, inset 0 1px 0 rgba(255,255,255,.25)`,
                }}
              >
                {o.id.slice(0, 3)}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-[15px] font-semibold">{tx(o.name)}</h3>
                <p className="text-muted font-mono text-[11px]">
                  {o.id} · v{o.version}
                </p>
              </div>
              <StatusBadge status={o.status} />
            </div>

            <p className="text-muted mt-4 line-clamp-3 text-[13px] leading-relaxed">
              {tx(o.description)}
            </p>

            <dl
              className="hairline mt-5 grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl border p-4 text-xs"
              style={{ backgroundColor: "var(--surface-sunken)" }}
            >
              <div>
                <dt className="text-muted text-[11px]">{t("common.domain")}</dt>
                <dd className="mt-0.5 flex items-center gap-1.5">
                  <Dot color={o.accent} />
                  {tx(o.domain)}
                </dd>
              </div>
              <div>
                <dt className="text-muted text-[11px]">{t("common.terms")}</dt>
                <dd className="mt-0.5 font-mono tabular-nums">{formatNumber(o.termCount)}</dd>
              </div>
              <div>
                <dt className="text-muted text-[11px]">{t("common.license")}</dt>
                <dd className="mt-0.5 flex items-center gap-1.5">
                  <LicenseBadge tier={o.licenseTier} />
                </dd>
              </div>
              <div>
                <dt className="text-muted text-[11px]">{t("common.updated")}</dt>
                <dd className="mt-0.5 font-mono">{o.released}</dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="text-muted mb-1.5 text-[11px]">{t("common.coverage")}</p>
              <Meter
                value={o.coverage}
                tone={o.coverage > 0.8 ? "brand" : o.coverage > 0.6 ? "accent" : "warn"}
              />
            </div>

            <footer className="hairline mt-auto flex items-center justify-between gap-3 border-t pt-5">
              <Badge tone="muted">{o.license}</Badge>
              {o.termCount > 0 ? (
                <Link
                  href={`/ontologies/${o.id}`}
                  className="text-brand-600 dark:text-brand-300 text-xs font-medium hover:underline"
                >
                  {t("action.browse")} →
                </Link>
              ) : (
                <span className="text-muted text-[11px]">{t("ontologies.empty")}</span>
              )}
            </footer>
          </Card>
        ))}
      </div>
    </>
  );
}
