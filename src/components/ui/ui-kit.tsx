import type { ReactNode } from "react";
import { Bell, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";


type Tone = "positive" | "negative" | "neutral";
export type BadgeTone = Tone | "warning";

const HINT_TEXT: Record<Tone, string> = {
  positive: "text-emerald-600 dark:text-emerald-400",
  negative: "text-red-600 dark:text-red-400",
  neutral: "text-slate-400",
};

const BADGE: Record<BadgeTone, string> = {
  positive: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-900",
  warning: "bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-900",
  negative: "bg-red-50 text-red-700 ring-red-200 dark:bg-red-950/40 dark:text-red-300 dark:ring-red-900",
  neutral: "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
};
export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-slate-400">{subtitle}</p> : null}
      </div>
      <div className="flex items-center gap-2">
        {actions}
        <label className="hidden h-10 min-w-48 items-center gap-2 rounded-lg border border-slate-200 bg-surface px-3 text-sm text-slate-400 shadow-sm md:flex">
          <Search size={16} />
          <input
            aria-label="Rechercher"
            placeholder="Rechercher..."
            className="w-full bg-transparent outline-none placeholder:text-slate-400"
          />
        </label>
        <button
          aria-label="Notifications"
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-surface text-slate-500 shadow-sm hover:bg-slate-50"
        >
          <Bell size={17} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-red-500" />
        </button>
      </div>
    </section>
  );
}
export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  hintIcon: HintIcon,
  negative,
  hintTone,
  badge,
}: {
  label: string;
  value: string;
  hint?: string;
  icon?: LucideIcon;
  hintIcon?: LucideIcon;
  negative?: boolean;
  hintTone?: Tone;
  badge?: { label: string; tone?: BadgeTone };
}) {
  const tone: Tone = hintTone ?? (negative ? "negative" : "positive");
  const empty = value === "—";

  return (
    <article className={`ui-panel p-4 ${negative ? "ring-1 ring-red-200 dark:ring-red-900/60" : ""}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</span>
        {Icon ? (
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${negative
              ? "bg-red-50 text-red-500 dark:bg-red-950/40 dark:text-red-400"
              : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
              }`}
          >
            <Icon size={15} aria-hidden />
          </span>
        ) : null}
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <p
          title={value}
          className={`min-w-0 truncate text-xl font-bold tabular-nums ${empty ? "text-slate-300 dark:text-slate-600" : "text-slate-950 dark:text-slate-50"
            }`}
        >
          {value}
        </p>
        {badge ? (
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${BADGE[badge.tone ?? "neutral"]}`}
          >
            {badge.label}
          </span>
        ) : null}
      </div>

      {hint ? (
        <p className={`mt-1.5 flex items-center gap-1 text-[11px] ${HINT_TEXT[tone]}`}>
          {HintIcon ? <HintIcon size={12} aria-hidden className="shrink-0" /> : null}
          {hint}
        </p>
      ) : null}
    </article>
  );
}
export function Panel({
  title,
  description,
  action,
  children,
  className = "",
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`ui-panel p-4 sm:p-5 ${className}`}>
      {title ? (
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-950">{title}</h2>
            {description ? <p className="mt-1 text-xs text-slate-400">{description}</p> : null}
          </div>
          {action}
        </div>
      ) : null}
      <div className={title ? "mt-4" : ""}>{children}</div>
    </section>
  );
}
export const tones: Record<string, string> = {
  green:
    "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  red: "bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400",
  amber:
    "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  violet: "bg-primary-soft text-primary",
  slate: "bg-slate-100 text-slate-600 dark:bg-slate-500/15 dark:text-slate-400",
};

export function Badge({ children, tone = "slate" }: { children: ReactNode; tone?: keyof typeof tones }) {
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function statusTone(status: string): keyof typeof tones {
  if (["Actif", "Validé", "Approuvé", "Soldé", "Confirmé", "Payé", "Faible", "SUCCESS"].includes(status)) return "green";
  if (["Bloqué", "Banni", "Rejeté", "En retard", "Critique", "Suspendu", "Élevé", "Annulé", "Verrouillé"].includes(status)) return "red";
  if (["En attente", "Partiel", "Dégradé", "Maintenance", "Majeur", "Moyen", "Closed"].includes(status)) return "amber";
  return "slate";
}
export const CREDIT_STATUS_TONES = {
  "Initié": "amber",
  "Ouvert": "blue",
  "Imprimé": "slate",
  "En cours sain": "green",
  "En cours en retard": "red",
  "Annulé - Non retiré": "slate",
  "Maturité par anticipation": "amber",
  "Rejeté": "red",
  "Clôturé": "green",
  "Demande de prêt annulée": "red",
} as const satisfies Record<string, keyof typeof tones>;
export function creditStatusTone(status: string): keyof typeof tones {
  console.log("statut -> ", status);
  return CREDIT_STATUS_TONES[
    status as keyof typeof CREDIT_STATUS_TONES
  ] ?? "slate";
}
export function DataTable({
  columns,
  children,
  minWidth = 720,
}: {
  columns: string[];
  children: ReactNode;
  minWidth?: number;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs" style={{ minWidth }}>
        <thead className="border-y border-slate-100 bg-slate-50 text-[10px] uppercase text-slate-400">
          <tr>
            {columns.map((column) => (
              <th key={column} className="px-3 py-2 font-medium">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-700">{children}</tbody>
      </table>
    </div>
  );
}
export function FilterBar({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-2">{children}</div>;
}

export function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex items-center gap-2 rounded-md border border-slate-200 bg-surface px-3 py-1.5 text-xs text-slate-500 shadow-sm">
      <span className="text-slate-400">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="bg-transparent text-slate-700 outline-none"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function TextFilter({
  value,
  onChange,
  placeholder = "Filtrer...",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="flex h-8 min-w-52 items-center gap-2 rounded-md border border-slate-200 bg-surface px-3 text-xs text-slate-400 shadow-sm">
      <Search size={14} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-slate-700 outline-none placeholder:text-slate-400"
      />
    </label>
  );
}

export function Progress({ value }: { value: number }) {
  return (
    <div className="h-1.5 w-full rounded-full bg-slate-100">
      <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  );
}

export function ActionButton({
  children,
  tone = "ghost",
  onClick,
}: {
  children: ReactNode;
  tone?: "primary" | "ghost" | "danger";
  onClick?: () => void;
}) {
  const styles = {
    primary: "bg-primary text-on-primary hover:bg-primary-hover",
    ghost: "border border-slate-200 bg-surface text-slate-600 hover:bg-slate-50",
    danger: "border border-red-200 bg-surface text-red-500 hover:bg-red-50 dark:border-red-500/25 dark:hover:bg-red-500/10 dark:text-red-400",
  }[tone];
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium shadow-sm ${styles}`}
    >
      {children}
    </button>
  );
}
