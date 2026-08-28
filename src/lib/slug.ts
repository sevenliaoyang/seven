export const termSlug = (id: string) => id.replace(":", "_");
export const termIdFromSlug = (slug: string) => decodeURIComponent(slug).replace("_", ":");
export const termHref = (id: string, ontology: string) =>
  `/ontologies/${ontology}/${termSlug(id)}`;
