"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Badge, Card, Code, PageHeader, SectionHeader, Segmented } from "@/components/ui";

const endpoints = [
  {
    method: "GET",
    path: "/v1/ontologies",
    zh: "列出已托管本体、版本与许可状态",
    en: "List hosted ontologies with version and licence state",
  },
  {
    method: "GET",
    path: "/v1/terms/{id}",
    zh: "按 ID 获取词条（标签、定义、同义词、交叉引用）",
    en: "Fetch a term by ID (labels, definition, synonyms, xrefs)",
  },
  {
    method: "GET",
    path: "/v1/terms/{id}/ancestors",
    zh: "获取祖先闭包，可用于按疾病大类聚合",
    en: "Ancestor closure, used to roll up to broader disease groups",
  },
  {
    method: "GET",
    path: "/v1/search",
    zh: "跨本体检索，支持 lang、ontology、limit 参数",
    en: "Cross-ontology search with lang, ontology and limit parameters",
  },
  {
    method: "POST",
    path: "/v1/normalize",
    zh: "单条或批量归一化，返回候选与置信度",
    en: "Single or bulk normalization returning candidates and confidence",
  },
  {
    method: "POST",
    path: "/v1/imports",
    zh: "上传自有许可词典（OBO/OWL/CSV）",
    en: "Upload a self-licensed dictionary (OBO/OWL/CSV)",
  },
];

const samples = {
  curl: `curl -X POST https://api.nexus-ontology.example/v1/normalize \\
  -H "Authorization: Bearer $NEXUS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "target_ontology": "MONDO",
    "lang": "auto",
    "auto_accept_threshold": 0.85,
    "items": [
      { "id": "row-1", "text": "帕金森病（早期，H-Y 1.5 级）" },
      { "id": "row-2", "text": "Type II diabetes melitus" }
    ]
  }'`,
  python: `from nexus_ontology import Client

client = Client(token=os.environ["NEXUS_TOKEN"])

result = client.normalize(
    items=["帕金森病（早期，H-Y 1.5 级）", "Type II diabetes melitus"],
    target_ontology="MONDO",
    auto_accept_threshold=0.85,
)

for row in result.rows:
    print(row.raw, row.top.term_id, round(row.top.score, 2), row.decision)`,
  sql: `-- dbt model: normalize a diagnosis column in place
select
    d.patient_id,
    d.diagnosis_text,
    n.term_id      as mondo_id,
    n.term_label   as mondo_label,
    n.score,
    n.decision
from {{ ref('stg_diagnoses') }} d
left join nexus.normalize_mondo(d.diagnosis_text) n
    on true
where n.decision <> 'unresolved'`,
} as const;

const response = `{
  "job_id": "JOB-5522",
  "auto_accept_threshold": 0.85,
  "rows": [
    {
      "id": "row-1",
      "raw": "帕金森病（早期，H-Y 1.5 级）",
      "decision": "auto_accepted",
      "candidates": [
        {
          "term_id": "MONDO:0005180",
          "label": { "zh": "帕金森病", "en": "Parkinson disease" },
          "score": 0.98,
          "method": "synonym",
          "matched_on": "帕金森病"
        }
      ],
      "residuals": { "stage": "H-Y 1.5" }
    },
    {
      "id": "row-2",
      "raw": "Type II diabetes melitus",
      "decision": "auto_accepted",
      "candidates": [
        {
          "term_id": "MONDO:0005148",
          "label": { "zh": "2 型糖尿病", "en": "type 2 diabetes mellitus" },
          "score": 0.94,
          "method": "fuzzy",
          "matched_on": "type ii diabetes"
        }
      ]
    }
  ],
  "summary": { "auto_accepted": 2, "needs_review": 0, "unresolved": 0 }
}`;

export default function ApiPage() {
  const { t, locale } = useI18n();
  const [lang, setLang] = useState<keyof typeof samples>("curl");

  return (
    <>
      <PageHeader eyebrow={t("nav.groupOps")} title={t("api.title")} subtitle={t("api.subtitle")} />

      <Card className="animate-rise">
        <SectionHeader title={t("api.endpoints")} />
        <ul className="-mx-2 divide-y" style={{ borderColor: "var(--border)" }}>
          {endpoints.map((e) => (
            <li
              key={e.path}
              className="flex flex-wrap items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-[var(--surface-muted)]"
            >
              <Badge tone={e.method === "GET" ? "accent" : "brand"} className="w-12 justify-center">
                {e.method}
              </Badge>
              <code className="font-mono text-[13px] font-medium">{e.path}</code>
              <span className="text-muted ml-auto text-xs">{locale === "zh" ? e.zh : e.en}</span>
            </li>
          ))}
        </ul>
      </Card>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card>
          <SectionHeader
            title={t("api.request")}
            action={
              <Segmented
                value={lang}
                size="sm"
                onChange={setLang}
                options={[
                  { value: "curl", label: "cURL" },
                  { value: "python", label: "Python" },
                  { value: "sql", label: "dbt / SQL" },
                ]}
              />
            }
          />
          <Code>{samples[lang]}</Code>
        </Card>

        <Card>
          <SectionHeader title={t("api.response")} />
          <Code>{response}</Code>
        </Card>
      </div>
    </>
  );
}
