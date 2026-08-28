# Nexus Ontology — 生物制药术语标准化平台 / Biopharma terminology platform

可点击的产品原型：托管公开生物医学本体（MONDO / ChEBI / HPO / UBERON），并在其上提供术语归一化与人工复核工作台。界面中英双语，支持浅色/深色主题。

Clickable prototype for a hosted biomedical ontology service plus a terminology
normalization and review workbench. Fully bilingual (中文 / English) UI with light
and dark themes.

## 屏幕 / Screens

| 路由 | 内容 |
| --- | --- |
| `/` | 总览：归一化吞吐、自动接受率、复核积压、本体覆盖率、审计动态 |
| `/ontologies` | 本体目录：版本、许可层级、同步状态、词条量 |
| `/ontologies/[ontology]` | 层级浏览器 + 词条详情（定义、双语同义词、交叉引用） |
| `/ontologies/[ontology]/[term]` | 直达某个词条 |
| `/search` | 跨本体检索：中英标签、同义词、本体 ID、交叉引用 |
| `/mapping` | 映射工作台：批量归一化、阈值自动接受、人工接受/驳回 |
| `/governance` | 版本差异、审计日志、发布快照 |
| `/api` | REST / Python / dbt 集成示例 |

`Ctrl/⌘ + K` 打开全局命令面板检索术语。

## 原型范围 / Prototype scope

- 数据为 `src/lib/data/` 下的静态样例，结构与真实 OBO 本体一致（真实 ID、层级、同义词）。
- `src/lib/normalize.ts` 是可运行的本地匹配器：精确 → 同义词 → 子串 → token 级编辑距离，返回候选与置信度。生产版本会换成服务端规则 + 向量检索。
- 受许可限制的词典（MedDRA、ATC 等）只展示元数据与许可状态，**不随产品分发**；生产形态是客户凭自有许可导入。

## 本地运行 / Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # eslint
npm run typecheck
npm run build
```

## 技术栈 / Stack

Next.js App Router、React、TypeScript、Tailwind CSS v4。无后端依赖，全部静态生成。
