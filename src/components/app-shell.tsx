"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { CommandPalette } from "@/components/command-palette";
import { Button, Segmented, cn } from "@/components/ui";
import { useI18n, type MessageKey } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

interface NavItem {
  href: string;
  key: MessageKey;
  icon: ReactNode;
}

const icon = (path: string) => (
  <svg viewBox="0 0 20 20" fill="none" className="size-4 shrink-0" aria-hidden>
    <path
      d={path}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const groups: { key: MessageKey; items: NavItem[] }[] = [
  {
    key: "nav.groupCore",
    items: [
      {
        href: "/",
        key: "nav.overview",
        icon: icon("M3 10.5 10 4l7 6.5M5 9.5V16h10V9.5"),
      },
      {
        href: "/ontologies",
        key: "nav.ontologies",
        icon: icon("M4 5h12M4 10h12M4 15h7M4 5v10"),
      },
      {
        href: "/search",
        key: "nav.search",
        icon: icon("M8.5 14a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM13 13l4 4"),
      },
    ],
  },
  {
    key: "nav.groupOps",
    items: [
      {
        href: "/mapping",
        key: "nav.mapping",
        icon: icon("M4 6h5m0 0 3 4-3 4m3-4h4M4 14h5"),
      },
      {
        href: "/governance",
        key: "nav.governance",
        icon: icon("M10 3l6 3v5c0 3.2-2.4 5.6-6 6.5C6.4 16.6 4 14.2 4 11V6l6-3Z"),
      },
      {
        href: "/api",
        key: "nav.api",
        icon: icon("M7 7 4 10l3 3m6-6 3 3-3 3M11.5 5l-3 10"),
      },
    ],
  },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { t, locale, setLocale } = useI18n();
  const { toggle } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <div className="flex min-h-dvh">
      {navOpen ? (
        <button
          aria-label="close navigation"
          className="fixed inset-0 z-30 bg-ink-950/45 backdrop-blur-[2px] lg:hidden"
          onClick={() => setNavOpen(false)}
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[268px] flex-col text-ink-300 transition-transform duration-300 lg:translate-x-0",
          navOpen ? "translate-x-0" : "-translate-x-full",
        )}
        style={{
          backgroundColor: "#0b111c",
          backgroundImage:
            "radial-gradient(420px 220px at 0% 0%, rgba(18,163,124,.20), transparent 70%)",
          borderRight: "1px solid rgba(255,255,255,.07)",
        }}
      >
        <div className="flex h-16 items-center gap-3 px-5">
          <span
            className="grid size-9 shrink-0 place-items-center rounded-[11px] text-sm font-bold text-white"
            style={{
              background: "linear-gradient(140deg,#38c096,#056751)",
              boxShadow: "0 6px 16px -6px rgba(18,163,124,.9), inset 0 1px 0 rgba(255,255,255,.25)",
            }}
          >
            N
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[13.5px] font-semibold text-white">
              {t("product.name")}
            </span>
            <span className="text-ink-400 block truncate text-[11px]">{t("product.tagline")}</span>
          </span>
        </div>

        <nav className="scrollbar-slim flex-1 overflow-y-auto px-3 py-3">
          {groups.map((group) => (
            <div key={group.key} className="mb-6">
              <p className="text-ink-500 mb-2 px-3 text-[10px] font-semibold tracking-[0.16em] uppercase">
                {t(group.key)}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "focus-ring group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] transition-colors",
                          active
                            ? "bg-white/[0.07] font-medium text-white"
                            : "text-ink-400 hover:bg-white/[0.04] hover:text-ink-100",
                        )}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setNavOpen(false)}
                      >
                        {active ? (
                          <span
                            aria-hidden
                            className="bg-brand-400 absolute top-1/2 left-0 h-5 w-[3px] -translate-y-1/2 rounded-r-full"
                            style={{
                              boxShadow: "0 0 12px rgba(56,192,150,.85)",
                            }}
                          />
                        ) : null}
                        <span
                          className={
                            active ? "text-brand-300" : "text-ink-500 group-hover:text-ink-300"
                          }
                        >
                          {item.icon}
                        </span>
                        {t(item.key)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="p-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
              <span className="bg-brand-400 size-1.5 rounded-full" />
              {t("product.env")}
            </p>
            <p className="text-ink-400 mt-1.5 text-[11px] leading-relaxed">
              {t("footer.prototype")}
            </p>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-[268px]">
        <header
          className="hairline sticky top-0 z-20 flex h-16 items-center gap-3 border-b px-4 backdrop-blur-xl lg:px-8"
          style={{
            backgroundColor: "color-mix(in srgb, var(--surface-muted) 80%, transparent)",
          }}
        >
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            aria-label="menu"
            onClick={() => setNavOpen((v) => !v)}
          >
            ☰
          </Button>

          <button
            onClick={() => setPaletteOpen(true)}
            className="hairline text-muted focus-ring flex h-9.5 w-full max-w-md items-center gap-2.5 rounded-xl border px-3.5 text-left text-[13px] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            style={{
              backgroundColor: "var(--surface-raised)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden>
              <path
                d="M8.5 14a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM13 13l4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="flex-1 truncate">{t("action.search")}</span>
            <kbd
              className="hairline hidden rounded-md border px-1.5 py-0.5 font-mono text-[10px] sm:block"
              style={{ backgroundColor: "var(--surface-sunken)" }}
            >
              Ctrl K
            </kbd>
          </button>

          <div className="ml-auto flex items-center gap-2">
            <Segmented
              value={locale}
              size="sm"
              onChange={(v) => setLocale(v)}
              options={[
                { value: "zh", label: "中文" },
                { value: "en", label: "EN" },
              ]}
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={toggle}
              aria-label={t("common.theme")}
              title={t("common.theme")}
            >
              <span className="dark:hidden">☀</span>
              <span className="hidden dark:inline">☾</span>
            </Button>
            <span
              className="ml-1 hidden size-8 shrink-0 place-items-center rounded-full text-xs font-semibold text-white sm:grid"
              style={{ background: "linear-gradient(135deg,#5b7cfa,#4361e0)" }}
              title="l.zhou"
            >
              LZ
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 py-7 lg:px-8 lg:py-10">
          {children}
        </main>
      </div>

      {paletteOpen ? <CommandPalette onClose={() => setPaletteOpen(false)} /> : null}
    </div>
  );
}
