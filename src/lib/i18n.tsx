"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Locale, LocalizedText } from "@/lib/types";

const dictionary = {
  "product.name": { zh: "Nexus Ontology", en: "Nexus Ontology" },
  "product.tagline": {
    zh: "生物制药术语标准化平台",
    en: "Biopharma terminology platform",
  },
  "product.env": { zh: "演示环境", en: "Demo workspace" },

  "nav.overview": { zh: "总览", en: "Overview" },
  "nav.ontologies": { zh: "本体库", en: "Ontologies" },
  "nav.search": { zh: "术语检索", en: "Term search" },
  "nav.mapping": { zh: "映射工作台", en: "Mapping workbench" },
  "nav.governance": { zh: "版本与治理", en: "Versions & governance" },
  "nav.api": { zh: "API 与集成", en: "API & integration" },
  "nav.groupCore": { zh: "知识资产", en: "Knowledge assets" },
  "nav.groupOps": { zh: "运营", en: "Operations" },

  "action.search": { zh: "搜索术语、ID、同义词", en: "Search terms, IDs, synonyms" },
  "action.openSearch": { zh: "打开检索", en: "Open search" },
  "action.accept": { zh: "接受", en: "Accept" },
  "action.reject": { zh: "驳回", en: "Reject" },
  "action.reset": { zh: "重置演示数据", en: "Reset demo data" },
  "action.viewAll": { zh: "查看全部", en: "View all" },
  "action.copy": { zh: "复制 ID", en: "Copy ID" },
  "action.copied": { zh: "已复制", en: "Copied" },
  "action.browse": { zh: "浏览层级", en: "Browse hierarchy" },
  "action.expandAll": { zh: "展开全部", en: "Expand all" },
  "action.collapseAll": { zh: "收起全部", en: "Collapse all" },
  "action.runNormalization": { zh: "运行归一化", en: "Run normalization" },
  "action.running": { zh: "归一化中…", en: "Normalizing…" },

  "common.language": { zh: "语言", en: "Language" },
  "common.theme": { zh: "主题", en: "Theme" },
  "common.terms": { zh: "词条", en: "terms" },
  "common.version": { zh: "版本", en: "Version" },
  "common.license": { zh: "许可", en: "Licence" },
  "common.coverage": { zh: "覆盖率", en: "Coverage" },
  "common.domain": { zh: "领域", en: "Domain" },
  "common.updated": { zh: "更新于", en: "Updated" },
  "common.definition": { zh: "定义", en: "Definition" },
  "common.synonyms": { zh: "同义词", en: "Synonyms" },
  "common.xrefs": { zh: "交叉引用", en: "Cross-references" },
  "common.parents": { zh: "上位词", en: "Parents" },
  "common.children": { zh: "下位词", en: "Children" },
  "common.usage30d": { zh: "近 30 天命中", en: "Hits (30d)" },
  "common.confidence": { zh: "置信度", en: "Confidence" },
  "common.method": { zh: "匹配方式", en: "Match method" },
  "common.source": { zh: "来源系统", en: "Source system" },
  "common.context": { zh: "上下文", en: "Context" },
  "common.reviewer": { zh: "复核人", en: "Reviewer" },
  "common.none": { zh: "无", en: "None" },
  "common.noResults": { zh: "没有匹配结果", en: "No matches" },
  "common.selectTerm": { zh: "从左侧层级中选择一个词条", en: "Pick a term from the hierarchy" },
  "common.rationale": { zh: "判定依据", en: "Rationale" },
  "common.of": { zh: "/", en: "of" },

  "status.active": { zh: "已同步", en: "In sync" },
  "status.stale": { zh: "有新版本", en: "Update available" },
  "status.license_required": { zh: "需客户许可", en: "Licence required" },
  "curation.curated": { zh: "已审校", en: "Curated" },
  "curation.provisional": { zh: "暂定", en: "Provisional" },
  "curation.obsolete": { zh: "已废弃", en: "Obsolete" },
  "license.open": { zh: "开放许可", en: "Open licence" },
  "license.restricted": { zh: "受限许可", en: "Restricted" },

  "method.exact": { zh: "精确匹配", en: "Exact" },
  "method.synonym": { zh: "同义词", en: "Synonym" },
  "method.fuzzy": { zh: "模糊匹配", en: "Fuzzy" },
  "method.vector": { zh: "语义向量", en: "Vector" },
  "method.llm": { zh: "LLM 复核", en: "LLM" },

  "decision.auto_accepted": { zh: "自动接受", en: "Auto-accepted" },
  "decision.needs_review": { zh: "待复核", en: "Needs review" },
  "decision.accepted": { zh: "人工接受", en: "Accepted" },
  "decision.rejected": { zh: "已驳回", en: "Rejected" },

  "overview.title": { zh: "总览", en: "Overview" },
  "overview.subtitle": {
    zh: "跨本体术语资产与归一化流水线的当前状态",
    en: "Current state of your ontology assets and the normalization pipeline",
  },
  "overview.kpi.rows": { zh: "近 24 小时归一化行数", en: "Rows normalized (24h)" },
  "overview.kpi.autoRate": { zh: "自动接受率", en: "Auto-accept rate" },
  "overview.kpi.backlog": { zh: "待复核队列", en: "Review backlog" },
  "overview.kpi.ontologies": { zh: "已托管本体", en: "Hosted ontologies" },
  "overview.throughput": { zh: "归一化吞吐（近 14 天）", en: "Normalization throughput (14 days)" },
  "overview.methodMix": { zh: "匹配方式构成", en: "Match method mix" },
  "overview.coverage": { zh: "各本体词汇覆盖率", en: "Vocabulary coverage by ontology" },
  "overview.reviewQueue": { zh: "最新待复核", en: "Latest items awaiting review" },
  "overview.activity": { zh: "审计动态", en: "Audit activity" },
  "overview.licenseNotice": {
    zh: "MedDRA、WHO-ATC 等受限词典不随产品分发，需客户上传自有许可副本后启用。",
    en: "Restricted dictionaries such as MedDRA and WHO-ATC are not distributed with the product; customers upload their own licensed copy to enable them.",
  },

  "ontologies.title": { zh: "本体库", en: "Ontologies" },
  "ontologies.subtitle": {
    zh: "已托管的标准本体、版本状态与许可边界",
    en: "Hosted standard ontologies, release status and licence boundaries",
  },
  "ontologies.empty": {
    zh: "该本体尚未导入内容，上传许可副本后即可浏览。",
    en: "No content imported yet — upload a licensed copy to browse this ontology.",
  },
  "ontologies.browserTitle": { zh: "层级浏览", en: "Hierarchy" },
  "ontologies.detailTitle": { zh: "词条详情", en: "Term detail" },

  "search.title": { zh: "术语检索", en: "Term search" },
  "search.subtitle": {
    zh: "跨本体检索标签、同义词、ID 与交叉引用（中英双语）",
    en: "Search labels, synonyms, IDs and cross-references across ontologies, in Chinese and English",
  },
  "search.placeholder": {
    zh: "试试「帕金森」、metformin、MONDO:0005148 或 DrugBank:DB00331",
    en: "Try “Parkinson”, 二甲双胍, MONDO:0005148 or DrugBank:DB00331",
  },
  "search.allOntologies": { zh: "全部本体", en: "All ontologies" },
  "search.hint": {
    zh: "输入至少一个字符开始检索；结果按匹配强度与使用频次排序。",
    en: "Type at least one character; results rank by match strength then usage.",
  },
  "search.matchedOn": { zh: "命中字段", en: "Matched on" },
  "search.resultCount": { zh: "条结果", en: "results" },

  "mapping.title": { zh: "映射工作台", en: "Mapping workbench" },
  "mapping.subtitle": {
    zh: "把自由文本归一到标准本体 ID，低置信度进入人工复核",
    en: "Normalize free text to standard ontology IDs; low-confidence rows route to human review",
  },
  "mapping.inputTitle": { zh: "粘贴待归一化文本", en: "Paste text to normalize" },
  "mapping.inputHint": {
    zh: "每行一条记录，模拟批量导入。",
    en: "One record per line, simulating a bulk import.",
  },
  "mapping.queue": { zh: "复核队列", en: "Review queue" },
  "mapping.filterAll": { zh: "全部", en: "All" },
  "mapping.candidates": { zh: "候选词条", en: "Candidate terms" },
  "mapping.selectedTarget": { zh: "当前目标", en: "Selected target" },
  "mapping.autoThreshold": { zh: "自动接受阈值", en: "Auto-accept threshold" },
  "mapping.thresholdHint": {
    zh: "阈值以上自动接受，以下进入复核队列。",
    en: "Above the threshold rows are auto-accepted; below they enter the review queue.",
  },
  "mapping.batchResult": { zh: "本次批处理结果", en: "Batch result" },
  "mapping.newBatch": { zh: "新导入", en: "New import" },
  "mapping.unresolved": { zh: "未命中", en: "Unresolved" },
  "mapping.decidedToast": { zh: "决策已记录到审计日志", en: "Decision recorded in the audit log" },

  "governance.title": { zh: "版本与治理", en: "Versions & governance" },
  "governance.subtitle": {
    zh: "本体版本差异、审计日志与发布快照",
    en: "Ontology version deltas, audit trail and release snapshots",
  },
  "governance.deltas": { zh: "版本差异", en: "Version deltas" },
  "governance.added": { zh: "新增", en: "Added" },
  "governance.obsoleted": { zh: "废弃", en: "Obsoleted" },
  "governance.relabelled": { zh: "标签变更", en: "Relabelled" },
  "governance.merged": { zh: "合并", en: "Merged" },
  "governance.audit": { zh: "审计日志", en: "Audit trail" },
  "governance.release": { zh: "发布快照", en: "Release snapshot" },
  "governance.releaseHint": {
    zh: "快照冻结全部本体版本与映射规则，可在注册申报中直接引用。",
    en: "A snapshot freezes every ontology version and mapping rule so it can be cited in a regulatory submission.",
  },

  "api.title": { zh: "API 与集成", en: "API & integration" },
  "api.subtitle": {
    zh: "REST 端点与批量归一化契约（原型展示，返回示例数据）",
    en: "REST endpoints and the bulk normalization contract (prototype responses are sample data)",
  },
  "api.request": { zh: "请求", en: "Request" },
  "api.response": { zh: "响应", en: "Response" },
  "api.endpoints": { zh: "端点", en: "Endpoints" },
  "api.sdk": { zh: "客户端示例", en: "Client example" },

  "footer.prototype": {
    zh: "可点击原型 — 数据为示例，用于评审交互与信息架构。",
    en: "Clickable prototype — sample data, for reviewing interaction and information architecture.",
  },
} as const;

export type MessageKey = keyof typeof dictionary;

interface I18nValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: MessageKey) => string;
  tx: (text: LocalizedText) => string;
  formatNumber: (n: number) => string;
  formatDateTime: (iso: string) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

const STORAGE_KEY = "nexus-locale";
const DEFAULT_LOCALE: Locale = "zh";

/** localStorage-backed locale store, read through useSyncExternalStore so the
 * persisted choice survives reloads without a hydration mismatch. */
const listeners = new Set<() => void>();
let cached: Locale | null = null;

const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
};

const getSnapshot = (): Locale => {
  if (cached) return cached;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    cached = stored === "zh" || stored === "en" ? stored : DEFAULT_LOCALE;
  } catch {
    cached = DEFAULT_LOCALE;
  }
  return cached;
};

const getServerSnapshot = (): Locale => DEFAULT_LOCALE;

const setLocale = (next: Locale) => {
  cached = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // storage unavailable — locale stays for this session only
  }
  listeners.forEach((listener) => listener());
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  const value = useMemo<I18nValue>(() => {
    const tag = locale === "zh" ? "zh-CN" : "en-US";
    return {
      locale,
      setLocale,
      t: (key) => dictionary[key][locale],
      tx: (text) => text[locale],
      formatNumber: (n) => new Intl.NumberFormat(tag).format(n),
      formatDateTime: (iso) =>
        new Intl.DateTimeFormat(tag, {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "UTC",
        }).format(new Date(iso)),
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
