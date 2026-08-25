"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

export const cn = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(" ");

export function Card({
  children,
  className,
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <section className={cn("surface rounded-2xl", padded && "p-5", className)}>{children}</section>
  );
}

export function SectionHeader({
  title,
  hint,
  action,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-4 flex items-start justify-between gap-4">
      <div>
        <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
        {hint ? <p className="text-muted mt-1 text-xs leading-relaxed">{hint}</p> : null}
      </div>
      {action}
    </header>
  );
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-muted mt-1.5 max-w-2xl text-sm leading-relaxed">{subtitle}</p>
      </div>
      {action}
    </header>
  );
}

type Tone = "neutral" | "brand" | "accent" | "warn" | "danger" | "muted";

const toneClass: Record<Tone, string> = {
  neutral: "bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-200",
  brand: "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200",
  accent: "bg-accent-500/10 text-accent-600 dark:text-accent-400",
  warn: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  danger: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
  muted: "bg-ink-100/70 text-ink-500 dark:bg-ink-800/60 dark:text-ink-400",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
        toneClass[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Dot({ color }: { color: string }) {
  return (
    <span
      aria-hidden
      className="inline-block size-2 rounded-full"
      style={{ backgroundColor: color }}
    />
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
};

export function Button({
  variant = "secondary",
  size = "md",
  className,
  ...rest
}: ButtonProps) {
  const variants = {
    primary:
      "bg-brand-600 text-white hover:bg-brand-700 disabled:bg-brand-600/50 shadow-[0_1px_2px_rgba(11,133,103,.35)]",
    secondary:
      "border bg-[var(--surface-raised)] hover:bg-[var(--surface-muted)] hairline disabled:opacity-50",
    ghost: "hover:bg-[var(--surface-muted)] disabled:opacity-50",
    danger:
      "border border-rose-200 text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
  } as const;
  return (
    <button
      className={cn(
        "focus-ring inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-colors",
        size === "sm" ? "h-8 px-2.5 text-xs" : "h-9 px-3 text-sm",
        variants[variant],
        className,
      )}
      {...rest}
    />
  );
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  size = "md",
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  size?: "sm" | "md";
}) {
  return (
    <div
      className="hairline inline-flex rounded-lg border p-0.5"
      style={{ backgroundColor: "var(--surface-muted)" }}
      role="tablist"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "focus-ring rounded-[6px] font-medium transition-colors",
              size === "sm" ? "h-6 px-2 text-[11px]" : "h-7 px-2.5 text-xs",
              active
                ? "bg-[var(--surface-raised)] shadow-sm"
                : "text-muted hover:text-[var(--text)]",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function Meter({
  value,
  tone = "brand",
  label,
}: {
  value: number;
  tone?: "brand" | "accent" | "warn" | "danger";
  label?: string;
}) {
  const colors = {
    brand: "var(--color-brand-500)",
    accent: "var(--color-accent-500)",
    warn: "#e0a83c",
    danger: "#ef6461",
  } as const;
  return (
    <div className="flex items-center gap-2">
      <div
        className="h-1.5 w-full overflow-hidden rounded-full"
        style={{ backgroundColor: "var(--border)" }}
        role="meter"
        aria-valuenow={Math.round(value * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div
          className="h-full rounded-full transition-[width] duration-500"
          style={{ width: `${Math.max(2, value * 100)}%`, backgroundColor: colors[tone] }}
        />
      </div>
      <span className="text-muted w-9 shrink-0 text-right font-mono text-[11px]">
        {Math.round(value * 100)}%
      </span>
    </div>
  );
}

export function StatTile({
  label,
  value,
  delta,
  hint,
}: {
  label: string;
  value: string;
  delta?: { value: string; positive: boolean };
  hint?: string;
}) {
  return (
    <Card className="animate-rise">
      <p className="text-muted text-xs font-medium">{label}</p>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-semibold tracking-tight tabular-nums">{value}</span>
        {delta ? (
          <span
            className={cn(
              "text-xs font-medium",
              delta.positive
                ? "text-brand-600 dark:text-brand-300"
                : "text-rose-600 dark:text-rose-300",
            )}
          >
            {delta.positive ? "▲" : "▼"} {delta.value}
          </span>
        ) : null}
      </div>
      {hint ? <p className="text-muted mt-1.5 text-[11px]">{hint}</p> : null}
    </Card>
  );
}

export function Sparkline({ values, height = 56 }: { values: number[]; height?: number }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const width = 100;
  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * width;
    const y = height - ((v - min) / span) * (height - 8) - 4;
    return `${x},${y}`;
  });
  const area = `M0,${height} L${points.join(" L")} L${width},${height} Z`;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="h-14 w-full"
      role="img"
      aria-hidden
    >
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-brand-500)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--color-brand-500)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#spark)" />
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke="var(--color-brand-500)"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Donut({
  slices,
  size = 132,
}: {
  slices: { label: string; value: number; color: string }[];
  size?: number;
}) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const arcs = slices.map((s, i) => {
    const length = (s.value / total) * circumference;
    const offset = slices.slice(0, i).reduce((sum, prev) => sum + (prev.value / total) * circumference, 0);
    return { ...s, length, offset };
  });
  return (
    <svg viewBox="0 0 132 132" style={{ width: size, height: size }} role="img" aria-hidden>
      <g transform="translate(66,66) rotate(-90)">
        {arcs.map((s) => (
          <circle
            key={s.label}
            r={radius}
            fill="none"
            stroke={s.color}
            strokeWidth="16"
            strokeDasharray={`${s.length} ${circumference - s.length}`}
            strokeDashoffset={-s.offset}
            strokeLinecap="butt"
          />
        ))}
      </g>
    </svg>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="hairline text-muted flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed px-6 py-10 text-center">
      <p className="text-sm font-medium">{title}</p>
      {hint ? <p className="max-w-sm text-xs leading-relaxed">{hint}</p> : null}
    </div>
  );
}

export function Code({ children }: { children: string }) {
  return (
    <pre
      className="scrollbar-slim hairline overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed"
      style={{ backgroundColor: "var(--surface-muted)" }}
    >
      <code>{children}</code>
    </pre>
  );
}

export function KeyValue({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[112px_1fr] gap-3 py-2 text-sm">
      <dt className="text-muted text-xs leading-6">{label}</dt>
      <dd className="min-w-0 leading-6">{children}</dd>
    </div>
  );
}
