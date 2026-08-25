export type Locale = "zh" | "en";

export type LocalizedText = Record<Locale, string>;

export type LicenseTier = "open" | "restricted";

export type OntologyStatus = "active" | "stale" | "license_required";

export interface Ontology {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  domain: LocalizedText;
  version: string;
  released: string;
  termCount: number;
  license: string;
  licenseTier: LicenseTier;
  status: OntologyStatus;
  /** Share of the customer's incoming vocabulary this ontology can resolve, 0-1. */
  coverage: number;
  accent: string;
}

export type CurationStatus = "curated" | "provisional" | "obsolete";

export interface Term {
  id: string;
  ontology: string;
  label: LocalizedText;
  definition: LocalizedText;
  synonyms: Record<Locale, string[]>;
  xrefs: string[];
  parents: string[];
  curation: CurationStatus;
  /** Number of times this term was hit by the normalization engine in the last 30 days. */
  usage: number;
}

export type MatchMethod = "exact" | "synonym" | "fuzzy" | "vector" | "llm";

export interface MappingCandidate {
  termId: string;
  score: number;
  method: MatchMethod;
  rationale: LocalizedText;
}

export type MappingDecision = "auto_accepted" | "needs_review" | "accepted" | "rejected";

export interface MappingRecord {
  id: string;
  raw: string;
  sourceSystem: LocalizedText;
  context: LocalizedText;
  targetOntology: string;
  candidates: MappingCandidate[];
  decision: MappingDecision;
  reviewer?: string;
  receivedAt: string;
}

export interface AuditEvent {
  id: string;
  actor: string;
  action: LocalizedText;
  target: string;
  at: string;
  kind: "import" | "mapping" | "review" | "release" | "access";
}

export interface VersionDelta {
  ontology: string;
  from: string;
  to: string;
  added: number;
  obsoleted: number;
  relabelled: number;
  merged: number;
  reviewedBy: string;
  at: string;
}
