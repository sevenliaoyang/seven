import { notFound } from "next/navigation";
import { OntologyExplorer } from "@/components/ontology-explorer";
import { ontologyById } from "@/lib/data/ontologies";
import { termById, terms } from "@/lib/data/terms";
import { termIdFromSlug, termSlug } from "@/lib/slug";

export function generateStaticParams() {
  return terms.map((t) => ({ ontology: t.ontology, term: termSlug(t.id) }));
}

export default async function TermPage({ params }: PageProps<"/ontologies/[ontology]/[term]">) {
  const { ontology, term } = await params;
  const termId = termIdFromSlug(term);
  if (!ontologyById(ontology) || !termById.has(termId)) notFound();
  return <OntologyExplorer ontologyId={ontology} selectedTermId={termId} />;
}
