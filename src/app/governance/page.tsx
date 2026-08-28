"use client";

import { auditEvents, versionDeltas } from "@/lib/data/mappings";
import { ontologyById } from "@/lib/data/ontologies";
import { useI18n } from "@/lib/i18n";
import { Badge, Card, Dot, PageHeader, SectionHeader } from "@/components/ui";

const kindTone = {
  import: "accent",
  mapping: "brand",
  review: "warn",
  release: "brand",
  access: "muted",
} as const;

export default function GovernancePage() {
  const { t, tx, formatNumber, formatDateTime } = useI18n();

  return (
    <>
      <PageHeader
        eyebrow={t("nav.groupOps")}
        title={t("governance.title")}
        subtitle={t("governance.subtitle")}
      />

      <Card className="animate-rise">
        <SectionHeader title={t("governance.deltas")} />
        <div className="scrollbar-slim -mx-6 overflow-x-auto px-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted hairline border-b text-left text-[10px] font-semibold tracking-[0.1em] uppercase">
                <th className="py-2.5 pr-4 font-semibold">{t("nav.ontologies")}</th>
                <th className="py-2.5 pr-4 font-semibold">{t("common.version")}</th>
                <th className="py-2.5 pr-4 font-semibold">{t("governance.added")}</th>
                <th className="py-2.5 pr-4 font-semibold">{t("governance.obsoleted")}</th>
                <th className="py-2.5 pr-4 font-semibold">{t("governance.relabelled")}</th>
                <th className="py-2.5 pr-4 font-semibold">{t("governance.merged")}</th>
                <th className="py-2.5 pr-4 font-semibold">{t("common.reviewer")}</th>
                <th className="py-2.5 font-semibold">{t("common.updated")}</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "var(--border)" }}>
              {versionDeltas.map((d) => {
                const ont = ontologyById(d.ontology);
                return (
                  <tr
                    key={`${d.ontology}-${d.to}`}
                    className="transition-colors hover:bg-[var(--surface-muted)]"
                  >
                    <td className="py-3 pr-4 font-medium">
                      <span className="flex items-center gap-2">
                        {ont ? <Dot color={ont.accent} /> : null}
                        {ont ? tx(ont.name) : d.ontology}
                      </span>
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs">
                      {d.from} → {d.to}
                    </td>
                    <td className="text-brand-600 dark:text-brand-300 py-3 pr-4 font-mono font-medium tabular-nums">
                      +{formatNumber(d.added)}
                    </td>
                    <td className="py-3 pr-4 font-mono font-medium tabular-nums text-rose-600 dark:text-rose-300">
                      −{formatNumber(d.obsoleted)}
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums">
                      {formatNumber(d.relabelled)}
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums">{formatNumber(d.merged)}</td>
                    <td className="py-3 pr-4 text-xs">{d.reviewedBy}</td>
                    <td className="text-muted py-3 font-mono text-[11px]">
                      {formatDateTime(d.at)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <SectionHeader title={t("governance.audit")} />
          <ol className="relative space-y-5 pl-5">
            <span
              aria-hidden
              className="absolute top-1 bottom-1 left-[5px] w-px"
              style={{ backgroundColor: "var(--border)" }}
            />
            {auditEvents.map((e) => (
              <li key={e.id} className="relative">
                <span
                  aria-hidden
                  className="absolute top-1.5 -left-5 size-[11px] rounded-full border-2"
                  style={{
                    backgroundColor: "var(--surface-raised)",
                    borderColor: "var(--color-brand-500)",
                  }}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={kindTone[e.kind]}>{e.kind}</Badge>
                  <code className="text-muted font-mono text-[11px]">{e.actor}</code>
                  <span className="text-muted ml-auto font-mono text-[11px]">
                    {formatDateTime(e.at)}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed">{tx(e.action)}</p>
                <code className="text-muted font-mono text-[11px]">{e.target}</code>
              </li>
            ))}
          </ol>
        </Card>

        <Card>
          <SectionHeader title={t("governance.release")} hint={t("governance.releaseHint")} />
          <div
            className="hairline rounded-2xl border p-5"
            style={{ backgroundColor: "var(--surface-sunken)" }}
          >
            <p className="text-brand-700 dark:text-brand-300 font-mono text-sm font-semibold">
              release/v2026.08
            </p>
            <ul className="text-muted mt-4 space-y-2 font-mono text-[11px]">
              <li>MONDO 2026-07-01</li>
              <li>CHEBI 241</li>
              <li>HP 2026-05-20</li>
              <li>UBERON 2026-04-08</li>
              <li>rules/normalizer 4.2.1</li>
              <li>threshold auto_accept = 0.85</li>
            </ul>
            <p className="text-muted hairline mt-4 border-t pt-4 font-mono text-[11px]">
              sha256:9f21c4…e0b7 · m.iwata
            </p>
          </div>
        </Card>
      </div>
    </>
  );
}
