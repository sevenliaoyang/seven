"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { searchTerms } from "@/lib/data/terms";
import { ontologyById } from "@/lib/data/ontologies";
import { useI18n } from "@/lib/i18n";
import { termHref } from "@/lib/slug";
import { Badge, Dot } from "@/components/ui";

export function CommandPalette({ onClose }: { onClose: () => void }) {
  const { t, locale, tx } = useI18n();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => searchTerms(query, locale).slice(0, 8), [query, locale]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter" && results[active]) {
        const term = results[active].term;
        onClose();
        router.push(termHref(term.id, term.ontology));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [results, active, onClose, router]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
    >
      <button
        aria-label="close"
        className="absolute inset-0 bg-ink-950/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="surface animate-rise relative w-full max-w-xl overflow-hidden rounded-2xl">
        <div className="hairline flex items-center gap-3 border-b px-4">
          <span className="text-muted text-sm">⌘</span>
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder={t("action.search")}
            className="h-12 w-full bg-transparent text-sm outline-none"
          />
          <kbd className="text-muted hairline rounded border px-1.5 py-0.5 font-mono text-[10px]">
            ESC
          </kbd>
        </div>
        <ul className="scrollbar-slim max-h-80 overflow-y-auto p-2">
          {results.length === 0 ? (
            <li className="text-muted px-3 py-6 text-center text-xs">
              {query ? t("common.noResults") : t("search.hint")}
            </li>
          ) : (
            results.map(({ term }, i) => {
              const ont = ontologyById(term.ontology);
              return (
                <li key={term.id}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => {
                      onClose();
                      router.push(termHref(term.id, term.ontology));
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left ${
                      i === active ? "bg-[var(--surface-muted)]" : ""
                    }`}
                  >
                    {ont ? <Dot color={ont.accent} /> : null}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm">{tx(term.label)}</span>
                      <span className="text-muted block truncate font-mono text-[11px]">
                        {term.id}
                      </span>
                    </span>
                    <Badge tone="muted">{term.ontology}</Badge>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
