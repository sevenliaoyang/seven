"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

export const cn = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(" ");

export function Card({
  children,
  className,
  padded = true,
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
  interactive?: boolean;
}) {
  return (
    <section
      className={cn(
        "surface overflow-hidden rounded-[18px]",
        padded && "p-5 sm:p-6",
        interactive && "lift",
        className,
      )}
    >
      {children}
    </section>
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
    <header className="mb-5 flex items-start justify-between gap-4">
      <div>
        <h2 className="text-[15px] font-semibold">{title}</h2>
        {hint ? <p className="text-muted mt-1 text-xs leading-relaxed">{hint}</p> : null}
      </div>
      {action}
    </header>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow ? (
          <p className="text-brand-600 dark:text-brand-300 mb-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-[28px] leading-tight font-semibold">{title}</h1>
        <p className="text-muted mt-2 max-w-2xl text-sm leading-relaxed">{subtitle}</p>
      </div>
      {action}
    </header>
  );
}

type Tone = "neutral" | "brand" | "accent" | "warn" | "danger" | "muted";

const toneClass: Record<Tone, string> = {
  neutral:
    "bg-ink-100 text-ink-700 ring-ink-200/70 dark:bg-ink-800 dark:text-ink-200 dark:ring-white/10",
  brand:
    "bg-brand-50 text-brand-700 ring-brand-200/80 dark:bg-brand-500/15 dark:text-brand-300 dark:ring-brand-400/25",
  accent:
    "bg-accent-500/10 text-accent-600 ring-accent-500/20 dark:text-accent-300 dark:ring-accent-400/25",
  warn: "bg-amber-50 text-amber-700 ring-amber-200/80 dark:bg-amber-400/12 dark:text-amber-300 dark:ring-amber-400/25",
  danger:
    "bg-rose-50 text-rose-700 ring-rose-200/80 dark:bg-rose-500/12 dark:text-rose-300 dark:ring-rose-400/25",
  muted:
    "bg-ink-100/70 text-ink-500 ring-ink-200/60 dark:bg-white/5 dark:text-ink-400 dark:ring-white/10",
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
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ring-1 ring-inset",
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
      className="inline-block size-2 shrink-0 rounded-full"
      style={{
        backgroundColor: color,
        boxShadow: `0 0 0 3px color-mix(in srgb, ${color} 18%, transparent)`,
      }}
    />
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
};

export function Button({ variant = "secondary", size = "md", className, ...rest }: ButtonProps) {
  const variants = {
    primary:
      "bg-gradient-to-b from-brand-500 to-brand-600 text-white shadow-[0_1px_2px_rgba(6,130,100,.45),inset_0_1px_0_rgba(255,255,255,.18)] hover:to-brand-700 disabled:opacity-55",
    secondary:
      "hairline border bg-[var(--surface-raised)] hover:bg-[var(--surface-muted)] hover:border-[var(--border-strong)] disabled:opacity-50",
    ghost:
      "text-muted hover:bg-[var(--surface-muted)] hover:text-[var(--text)] disabled:opacity-50",
    danger:
      "border border-rose-200 text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
  } as const;
  return (
    <button
      className={cn(
        "focus-ring inline-flex items-center justify-center gap-1.5 rounded-[10px] font-medium transition-all active:scale-[0.98]",
        size === "sm" ? "h-8 px-2.5 text-xs" : "h-9 px-3.5 text-sm",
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
    <div className="flex items-center gap-2.5">
      <div
        className="h-2 w-full overflow-hidden rounded-full"
        style={{
          backgroundColor: "var(--surface-sunken)",
          boxShadow: "inset 0 0 0 1px var(--border)",
        }}
        role="meter"
        aria-valuenow={Math.round(value * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div
          className="h-full rounded-full transition-[width] duration-700"
          style={{
            width: `${Math.max(2, value * 100)}%`,
            backgroundImage: `linear-gradient(90deg, color-mix(in srgb, ${colors[tone]} 62%, white), ${colors[tone]})`,
          }}
        />
      </div>
      <span className="w-9 shrink-0 text-right font-mono text-[11px] font-medium tabular-nums">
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
    <Card interactive className="animate-rise edge-glow">
      <p className="text-muted text-[11px] font-semibold tracking-[0.1em] uppercase">{label}</p>
      <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
        <span className="text-[30px] leading-none font-semibold tabular-nums">{value}</span>
        {delta ? (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset tabular-nums",
              delta.positive
                ? "bg-brand-50 text-brand-700 ring-brand-200/80 dark:bg-brand-500/15 dark:text-brand-300 dark:ring-brand-400/25"
                : "bg-rose-50 text-rose-700 ring-rose-200/80 dark:bg-rose-500/12 dark:text-rose-300 dark:ring-rose-400/25",
            )}
          >
            {delta.positive ? "↑" : "↓"} {delta.value}
          </span>
        ) : null}
      </div>
      {hint ? <p className="text-muted mt-3 text-[11px]">{hint}</p> : null}
    </Card>
  );
}

export function Sparkline({ values, height = 96 }: { values: number[]; height?: number }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const width = 100;
  const pad = 8;
  const coords = values.map((v, i) => ({
    x: (i / (values.length - 1)) * width,
    y: height - ((v - min) / span) * (height - pad * 2) - pad,
  }));
  const points = coords.map((c) => `${c.x},${c.y}`);
  const area = `M0,${height} L${points.join(" L")} L${width},${height} Z`;
  const last = coords[coords.length - 1];
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="w-full"
      style={{ height }}
      role="img"
      aria-hidden
    >
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-brand-500)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--color-brand-500)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="spark-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-brand-400)" />
          <stop offset="100%" stopColor="var(--color-brand-600)" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line
          key={f}
          x1="0"
          x2={width}
          y1={height * f}
          y2={height * f}
          stroke="var(--border)"
          strokeWidth="1"
          strokeDasharray="3 5"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <path d={area} fill="url(#spark-fill)" />
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke="url(#spark-line)"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle
        cx={last.x}
        cy={last.y}
        r="2.5"
        fill="var(--surface-raised)"
        stroke="var(--color-brand-500)"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Donut({
  slices,
  size = 132,
  centerLabel,
  centerValue,
}: {
  slices: { label: string; value: number; color: string }[];
  size?: number;
  centerLabel?: string;
  centerValue?: string;
}) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const gap = 1.5;
  const arcs = slices.map((s, i) => {
    const length = Math.max((s.value / total) * circumference - gap, 0.5);
    const offset = slices
      .slice(0, i)
      .reduce((sum, prev) => sum + (prev.value / total) * circumference, 0);
    return { ...s, length, offset };
  });
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 132 132" className="size-full" role="img" aria-hidden>
        <g transform="translate(66,66) rotate(-90)">
          <circle r={radius} fill="none" stroke="var(--surface-sunken)" strokeWidth="14" />
          {arcs.map((s) => (
            <circle
              key={s.label}
              r={radius}
              fill="none"
              stroke={s.color}
              strokeWidth="14"
              strokeDasharray={`${s.length} ${circumference - s.length}`}
              strokeDashoffset={-s.offset}
              strokeLinecap="round"
            />
          ))}
        </g>
      </svg>
      {centerValue ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-semibold tabular-nums">{centerValue}</span>
          {centerLabel ? (
            <span className="text-muted text-[10px] tracking-wide">{centerLabel}</span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div
      className="hairline text-muted flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed px-6 py-12 text-center"
      style={{ backgroundColor: "var(--surface-sunken)" }}
    >
      <p className="text-sm font-medium">{title}</p>
      {hint ? <p className="max-w-sm text-xs leading-relaxed">{hint}</p> : null}
    </div>
  );
}

export function Code({ children }: { children: string }) {
  return (
    <pre
      className="scrollbar-slim hairline overflow-x-auto rounded-2xl border p-4 font-mono text-xs leading-relaxed"
      style={{ backgroundColor: "var(--surface-sunken)" }}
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
