import { notFound } from "next/navigation";
import { OntologyExplorer } from "@/components/ontology-explorer";
import { ontologies, ontologyById } from "@/lib/data/ontologies";

export function generateStaticParams() {
  return ontologies.map((o) => ({ ontology: o.id }));
}

export default async function OntologyPage({ params }: PageProps<"/ontologies/[ontology]">) {
  const { ontology } = await params;
  if (!ontologyById(ontology)) notFound();
  return <OntologyExplorer ontologyId={ontology} />;
}
