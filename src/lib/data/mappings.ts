import type { AuditEvent, MappingRecord, VersionDelta } from "@/lib/types";

export const mappingRecords: MappingRecord[] = [
  {
    id: "MAP-10241",
    raw: "帕金森病（早期，H-Y 1.5 级）",
    sourceSystem: { zh: "EDC — 试验 SVN-301", en: "EDC — trial SVN-301" },
    context: { zh: "入排标准 / 主要诊断", en: "Eligibility criteria / primary diagnosis" },
    targetOntology: "MONDO",
    receivedAt: "2026-08-24T09:12:00Z",
    decision: "auto_accepted",
    candidates: [
      {
        termId: "MONDO:0005180",
        score: 0.98,
        method: "synonym",
        rationale: {
          zh: "中文同义词「帕金森病」精确命中，分期描述被识别为修饰语并剥离。",
          en: "Exact hit on the Chinese synonym 帕金森病; the staging phrase was stripped as a modifier.",
        },
      },
      {
        termId: "MONDO:0008199",
        score: 0.61,
        method: "vector",
        rationale: {
          zh: "语义相近但缺少发病年龄证据，未选为首选。",
          en: "Semantically close but lacks onset-age evidence, so not preferred.",
        },
      },
    ],
  },
  {
    id: "MAP-10242",
    raw: "Type II diabetes melitus",
    sourceSystem: { zh: "真实世界数据 — 省级 HIS 抽取", en: "RWD — provincial HIS extract" },
    context: { zh: "诊断字段（自由文本）", en: "Diagnosis field (free text)" },
    targetOntology: "MONDO",
    receivedAt: "2026-08-24T09:14:00Z",
    decision: "auto_accepted",
    candidates: [
      {
        termId: "MONDO:0005148",
        score: 0.94,
        method: "fuzzy",
        rationale: {
          zh: "拼写错误 melitus→mellitus，编辑距离 1，命中同义词 “type II diabetes”。",
          en: "Typo melitus→mellitus at edit distance 1, matching the synonym “type II diabetes”.",
        },
      },
      {
        termId: "MONDO:0005147",
        score: 0.42,
        method: "fuzzy",
        rationale: { zh: "同族术语，但分型不符。", en: "Sibling term but wrong subtype." },
      },
    ],
  },
  {
    id: "MAP-10243",
    raw: "asprin 100mg enteric coated tab",
    sourceSystem: { zh: "合并用药登记", en: "Concomitant medication log" },
    context: { zh: "药品名称 + 剂型", en: "Product name + dose form" },
    targetOntology: "CHEBI",
    receivedAt: "2026-08-24T09:20:00Z",
    decision: "needs_review",
    candidates: [
      {
        termId: "CHEBI:15365",
        score: 0.79,
        method: "fuzzy",
        rationale: {
          zh: "asprin→aspirin 编辑距离 1；剂量与剂型被识别为非本体属性，建议写入结构化字段而非映射目标。",
          en: "asprin→aspirin at edit distance 1; strength and dose form are non-ontological attributes and should go to structured fields, not the mapping target.",
        },
      },
      {
        termId: "CHEBI:35480",
        score: 0.35,
        method: "vector",
        rationale: {
          zh: "角色分支（镇痛药）不适合作为成分映射目标。",
          en: "Role branch (analgesic) is not an appropriate target for an ingredient mapping.",
        },
      },
    ],
  },
  {
    id: "MAP-10244",
    raw: "resting tremor of right hand",
    sourceSystem: { zh: "研究者病例报告表", en: "Investigator CRF" },
    context: { zh: "神经系统检查所见", en: "Neurological examination finding" },
    targetOntology: "HP",
    receivedAt: "2026-08-24T09:31:00Z",
    decision: "needs_review",
    candidates: [
      {
        termId: "HP:0002322",
        score: 0.88,
        method: "exact",
        rationale: {
          zh: "标签精确命中；解剖侧别「right hand」需拆分为独立限定符。",
          en: "Exact label hit; the laterality “right hand” must be split into a separate qualifier.",
        },
      },
      {
        termId: "HP:0001337",
        score: 0.7,
        method: "synonym",
        rationale: { zh: "父级术语，粒度更粗。", en: "Parent term, coarser granularity." },
      },
    ],
  },
  {
    id: "MAP-10245",
    raw: "非小细胞肺癌 IIIB 期 EGFR 19del",
    sourceSystem: { zh: "分子病理报告", en: "Molecular pathology report" },
    context: { zh: "诊断 + 分期 + 变异", en: "Diagnosis + stage + variant" },
    targetOntology: "MONDO",
    receivedAt: "2026-08-24T09:44:00Z",
    decision: "needs_review",
    candidates: [
      {
        termId: "MONDO:0008903",
        score: 0.91,
        method: "synonym",
        rationale: {
          zh: "疾病部分精确命中；分期与变异应分别映射至 TNM 与 HGVS，不属于疾病本体。",
          en: "Disease portion matches exactly; stage and variant belong in TNM and HGVS fields, not the disease ontology.",
        },
      },
      {
        termId: "MONDO:0004992",
        score: 0.55,
        method: "vector",
        rationale: { zh: "上位概念，过于宽泛。", en: "Superclass, too broad." },
      },
    ],
  },
  {
    id: "MAP-10246",
    raw: "老年痴呆",
    sourceSystem: { zh: "患者自报病史", en: "Patient-reported history" },
    context: { zh: "既往病史", en: "Medical history" },
    targetOntology: "MONDO",
    receivedAt: "2026-08-24T09:52:00Z",
    decision: "needs_review",
    candidates: [
      {
        termId: "MONDO:0004975",
        score: 0.72,
        method: "llm",
        rationale: {
          zh: "俗称「老年痴呆」通常指阿尔茨海默病，但也可能泛指各类痴呆，需人工确认。",
          en: "The colloquial term usually denotes Alzheimer disease but may cover dementia generally; needs human confirmation.",
        },
      },
      {
        termId: "HP:0001268",
        score: 0.68,
        method: "vector",
        rationale: {
          zh: "若原文表达的是症状而非诊断，应改映射至 HPO 表型。",
          en: "If the source expresses a symptom rather than a diagnosis, the HPO phenotype is the correct target.",
        },
      },
    ],
  },
  {
    id: "MAP-10247",
    raw: "Glucophage XR 500",
    sourceSystem: { zh: "药房出库数据", en: "Pharmacy dispensing feed" },
    context: { zh: "商品名 + 缓释剂型", en: "Brand name + extended release" },
    targetOntology: "CHEBI",
    receivedAt: "2026-08-24T10:03:00Z",
    decision: "accepted",
    reviewer: "l.zhou",
    candidates: [
      {
        termId: "CHEBI:6801",
        score: 0.9,
        method: "synonym",
        rationale: {
          zh: "商品名 Glucophage 命中同义词表，活性成分为二甲双胍。",
          en: "Brand name Glucophage hits the synonym table; the active ingredient is metformin.",
        },
      },
      {
        termId: "CHEBI:35526",
        score: 0.4,
        method: "vector",
        rationale: { zh: "药理角色，非成分。", en: "Pharmacological role, not an ingredient." },
      },
    ],
  },
  {
    id: "MAP-10248",
    raw: "substancia nigra pars compacta",
    sourceSystem: { zh: "影像学报告", en: "Imaging report" },
    context: { zh: "感兴趣区（ROI）", en: "Region of interest" },
    targetOntology: "UBERON",
    receivedAt: "2026-08-24T10:11:00Z",
    decision: "needs_review",
    candidates: [
      {
        termId: "UBERON:0002038",
        score: 0.76,
        method: "fuzzy",
        rationale: {
          zh: "substancia→substantia 拼写纠正；pars compacta 亚结构在当前版本中尚未导入。",
          en: "Spelling corrected substancia→substantia; the pars compacta subdivision is not yet imported in this release.",
        },
      },
    ],
  },
  {
    id: "MAP-10249",
    raw: "血糖偏高（空腹 8.9 mmol/L）",
    sourceSystem: { zh: "体检中心批量导入", en: "Health-screening bulk import" },
    context: { zh: "检验结论", en: "Laboratory conclusion" },
    targetOntology: "HP",
    receivedAt: "2026-08-24T10:18:00Z",
    decision: "auto_accepted",
    candidates: [
      {
        termId: "HP:0003074",
        score: 0.93,
        method: "synonym",
        rationale: {
          zh: "同义词「血糖升高」命中；数值被抽取为独立观测值。",
          en: "Synonym 血糖升高 matched; the numeric value was extracted as a separate observation.",
        },
      },
    ],
  },
  {
    id: "MAP-10250",
    raw: "PARK2 juvenile parkinsonism",
    sourceSystem: { zh: "遗传检测报告", en: "Genetic testing report" },
    context: { zh: "分子诊断结论", en: "Molecular diagnosis" },
    targetOntology: "MONDO",
    receivedAt: "2026-08-24T10:26:00Z",
    decision: "rejected",
    reviewer: "y.chen",
    candidates: [
      {
        termId: "MONDO:0011658",
        score: 0.86,
        method: "synonym",
        rationale: {
          zh: "同义词 PARK2 命中，但该词条仍为 provisional，团队约定暂不用于提交数据集。",
          en: "Synonym PARK2 matched, but the term is still provisional and the team has agreed not to use it in submission datasets.",
        },
      },
    ],
  },
];

export const auditEvents: AuditEvent[] = [
  {
    id: "EV-8801",
    actor: "pipeline/ingest",
    action: { zh: "导入 Mondo 2026-07-01 并重建层级闭包", en: "Imported Mondo 2026-07-01 and rebuilt hierarchy closure" },
    target: "MONDO",
    at: "2026-08-24T02:10:00Z",
    kind: "import",
  },
  {
    id: "EV-8802",
    actor: "l.zhou",
    action: { zh: "确认 Glucophage XR 500 → 二甲双胍", en: "Confirmed Glucophage XR 500 → metformin" },
    target: "MAP-10247",
    at: "2026-08-24T10:05:00Z",
    kind: "review",
  },
  {
    id: "EV-8803",
    actor: "y.chen",
    action: { zh: "驳回映射：目标词条为 provisional", en: "Rejected mapping: target term is provisional" },
    target: "MAP-10250",
    at: "2026-08-24T10:29:00Z",
    kind: "review",
  },
  {
    id: "EV-8804",
    actor: "svc/normalizer",
    action: { zh: "批量归一化 12,480 行，自动接受 81.4%", en: "Normalised 12,480 rows in bulk, 81.4% auto-accepted" },
    target: "JOB-5521",
    at: "2026-08-24T08:00:00Z",
    kind: "mapping",
  },
  {
    id: "EV-8805",
    actor: "m.iwata",
    action: { zh: "发布术语集快照 v2026.08 供注册申报引用", en: "Released terminology snapshot v2026.08 for regulatory citation" },
    target: "release/v2026.08",
    at: "2026-08-23T16:40:00Z",
    kind: "release",
  },
  {
    id: "EV-8806",
    actor: "admin",
    action: { zh: "为药物警戒组授予 MedDRA 命名空间只读权限", en: "Granted the pharmacovigilance group read access to the MedDRA namespace" },
    target: "group/pv",
    at: "2026-08-23T11:05:00Z",
    kind: "access",
  },
];

export const versionDeltas: VersionDelta[] = [
  {
    ontology: "MONDO",
    from: "2026-06-03",
    to: "2026-07-01",
    added: 214,
    obsoleted: 37,
    relabelled: 96,
    merged: 12,
    reviewedBy: "y.chen",
    at: "2026-08-24T02:40:00Z",
  },
  {
    ontology: "CHEBI",
    from: "240",
    to: "241",
    added: 508,
    obsoleted: 21,
    relabelled: 143,
    merged: 5,
    reviewedBy: "l.zhou",
    at: "2026-08-12T04:15:00Z",
  },
  {
    ontology: "HP",
    from: "2026-04-15",
    to: "2026-05-20",
    added: 88,
    obsoleted: 9,
    relabelled: 41,
    merged: 2,
    reviewedBy: "m.iwata",
    at: "2026-05-21T09:00:00Z",
  },
];

/** Daily normalized-row volume for the last 14 days, most recent last. */
export const throughputSeries = [
  8120, 9340, 7760, 11020, 12480, 10110, 6420, 5980, 12940, 13580, 12010, 14260, 15130, 12480,
];

export const methodMix = [
  { method: "exact" as const, share: 0.38 },
  { method: "synonym" as const, share: 0.27 },
  { method: "fuzzy" as const, share: 0.17 },
  { method: "vector" as const, share: 0.13 },
  { method: "llm" as const, share: 0.05 },
];
