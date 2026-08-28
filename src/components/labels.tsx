"use client";

import { Badge } from "@/components/ui";
import { useI18n } from "@/lib/i18n";
import type {
  CurationStatus,
  LicenseTier,
  MappingDecision,
  MatchMethod,
  OntologyStatus,
} from "@/lib/types";

export function StatusBadge({ status }: { status: OntologyStatus }) {
  const { t } = useI18n();
  const tone = status === "active" ? "brand" : status === "stale" ? "warn" : "danger";
  return <Badge tone={tone}>{t(`status.${status}`)}</Badge>;
}

export function LicenseBadge({ tier }: { tier: LicenseTier }) {
  const { t } = useI18n();
  return (
    <Badge tone={tier === "open" ? "muted" : "warn"}>{t(`license.${tier}`)}</Badge>
  );
}

export function CurationBadge({ curation }: { curation: CurationStatus }) {
  const { t } = useI18n();
  const tone = curation === "curated" ? "brand" : curation === "provisional" ? "warn" : "danger";
  return <Badge tone={tone}>{t(`curation.${curation}`)}</Badge>;
}

export function MethodBadge({ method }: { method: MatchMethod }) {
  const { t } = useI18n();
  const tone =
    method === "exact" || method === "synonym" ? "brand" : method === "llm" ? "accent" : "neutral";
  return <Badge tone={tone}>{t(`method.${method}`)}</Badge>;
}

export function DecisionBadge({ decision }: { decision: MappingDecision }) {
  const { t } = useI18n();
  const tone =
    decision === "auto_accepted" || decision === "accepted"
      ? "brand"
      : decision === "needs_review"
        ? "warn"
        : "danger";
  return <Badge tone={tone}>{t(`decision.${decision}`)}</Badge>;
}

export const methodColor: Record<MatchMethod, string> = {
  exact: "#0c8567",
  synonym: "#3cc19a",
  fuzzy: "#5b7cfa",
  vector: "#b06ef0",
  llm: "#e08a3c",
};
