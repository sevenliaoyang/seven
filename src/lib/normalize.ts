import { terms } from "@/lib/data/terms";
import type { MatchMethod, Term } from "@/lib/types";

export interface NormalizationCandidate {
  term: Term;
  score: number;
  method: MatchMethod;
  matchedOn: string;
}

export interface NormalizationResult {
  raw: string;
  candidates: NormalizationCandidate[];
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      row[j] = Math.min(
        prev[j] + 1,
        row[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    prev = row;
  }
  return prev[b.length];
}

const similarity = (a: string, b: string) => 1 - levenshtein(a, b) / Math.max(a.length, b.length);

interface Entry {
  value: string;
  method: MatchMethod;
}

const entriesFor = (term: Term): Entry[] => [
  { value: term.id.toLowerCase(), method: "exact" },
  { value: term.label.en.toLowerCase(), method: "exact" },
  { value: term.label.zh.toLowerCase(), method: "exact" },
  ...term.synonyms.en.map((s) => ({ value: s.toLowerCase(), method: "synonym" as const })),
  ...term.synonyms.zh.map((s) => ({ value: s.toLowerCase(), method: "synonym" as const })),
  ...term.xrefs.map((s) => ({ value: s.toLowerCase(), method: "exact" as const })),
];

/**
 * Cascade used by the prototype: exact string identity, containment of a label
 * or synonym inside the raw string, then token-level edit-distance recovery for
 * misspellings. Real deployments add an embedding stage plus LLM adjudication;
 * those tiers are represented in the seeded review queue instead.
 */
export function normalizeText(raw: string, ontologyFilter?: string): NormalizationResult {
  const text = raw.trim().toLowerCase();
  const tokens = text.split(/[\s,;/()（）·]+/).filter(Boolean);
  const candidates: NormalizationCandidate[] = [];

  for (const term of terms) {
    if (ontologyFilter && term.ontology !== ontologyFilter) continue;
    let best: NormalizationCandidate | null = null;

    for (const entry of entriesFor(term)) {
      if (!entry.value) continue;
      let score = 0;
      let method: MatchMethod = entry.method;

      if (text === entry.value) {
        score = 1;
      } else if (text.includes(entry.value) && entry.value.length >= 2) {
        score = Math.min(0.95, 0.68 + 0.27 * (entry.value.length / Math.max(text.length, 1)));
      } else {
        const windowSize = entry.value.split(/\s+/).length;
        for (let i = 0; i + windowSize <= tokens.length; i += 1) {
          const window = tokens.slice(i, i + windowSize).join(" ");
          const sim = similarity(window, entry.value);
          if (sim >= 0.8 && sim * 0.9 > score) {
            score = sim * 0.9;
            method = "fuzzy";
          }
        }
      }

      if (score > (best?.score ?? 0)) {
        best = { term, score, method, matchedOn: entry.value };
      }
    }

    if (best) candidates.push(best);
  }

  return {
    raw,
    candidates: candidates
      .sort((a, b) => b.score - a.score || b.term.usage - a.term.usage)
      .slice(0, 3),
  };
}

export const sampleBatch = [
  "帕金森病 早期 H-Y 2 级",
  "Type II diabetes melitus",
  "asprin 100mg enteric coated tab",
  "Glucophage XR 500",
  "resting tremor of right hand",
  "非小细胞肺癌 IIIB 期",
  "hyperglycemia fasting 8.9 mmol/L",
  "unmapped legacy code XZ-99",
].join("\n");
