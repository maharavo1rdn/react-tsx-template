import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { AlertTriangle, CheckCircle2, Info, Loader2, X, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

export const Skeleton = ({ className }: { className?: string }) => (
  <div className={cn("animate-pulse rounded-lg bg-slate-200/70", className)} />
);

interface RefreshingBannerProps {
  label?: string;
  className?: string;
}

export const RefreshingBanner = ({
  label = "Mise à jour des données…",
  className,
}: RefreshingBannerProps) => (
  <div
    role="status"
    className={cn(
      "inline-flex items-center gap-2 rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500",
      className
    )}
  >
    <Loader2 size={14} className="animate-spin text-primary" aria-hidden="true" />
    {label}
  </div>
);

interface LoadingOverlayProps {
  active: boolean;
  label?: string;
  className?: string;
}

export const LoadingOverlay = ({
  active,
  label = "Chargement…",
  className,
}: LoadingOverlayProps) => {
  if (!active) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 rounded-xl bg-surface/70 backdrop-blur-[2px] transition-opacity",
        className
      )}
    >
      <Loader2 size={22} className="animate-spin text-primary" aria-hidden="true" />
      <span className="text-xs font-medium text-slate-500">{label}</span>
    </div>
  );
};

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) => (
  <div className="ui-panel-muted flex flex-col items-center justify-center px-6 py-12 text-center">
    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-sky-700 dark:text-sky-400 shadow-sm border border-slate-200/80">
      <Icon size={22} />
    </div>
    <h2 className="text-base font-semibold text-slate-950">{title}</h2>
    <p className="mt-1 max-w-md text-sm text-slate-500">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

interface ToastProps {
  tone?: "success" | "warning" | "error" | "info";
  title: string;
  description?: string;
  onClose?: () => void;
  action?: ReactNode;
  className?: string;
}

export const Toast = ({
  tone = "info",
  title,
  description,
  onClose,
  action,
  className,
}: ToastProps) => {
  const toneMap = {
    error: {
      icon: XCircle,
      wrapper:
        "bg-rose-50/95 border-rose-200/90 text-rose-950 shadow-rose-950/5 dark:bg-rose-500/10 dark:border-rose-500/20 dark:text-rose-100 dark:shadow-none",
      iconColor: "text-rose-600 dark:text-rose-400",
      descColor: "text-rose-800/90 dark:text-rose-200/90",
      closeBtn:
        "text-rose-600/80 hover:bg-rose-100 hover:text-rose-950 dark:text-rose-400/80 dark:hover:bg-rose-500/15 dark:hover:text-rose-100",
    },
    success: {
      icon: CheckCircle2,
      wrapper:
        "bg-emerald-50/95 border-emerald-200/90 text-emerald-950 shadow-emerald-950/5 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-100 dark:shadow-none",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      descColor: "text-emerald-800/90 dark:text-emerald-200/90",
      closeBtn:
        "text-emerald-600/80 hover:bg-emerald-100 hover:text-emerald-950 dark:text-emerald-400/80 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-100",
    },
    warning: {
      icon: AlertTriangle,
      wrapper:
        "bg-amber-50/95 border-amber-200/90 text-amber-950 shadow-amber-950/5 dark:bg-amber-500/10 dark:border-amber-500/20 dark:text-amber-100 dark:shadow-none",
      iconColor: "text-amber-600 dark:text-amber-400",
      descColor: "text-amber-800/90 dark:text-amber-200/90",
      closeBtn:
        "text-amber-600/80 hover:bg-amber-100 hover:text-amber-950 dark:text-amber-400/80 dark:hover:bg-amber-500/15 dark:hover:text-amber-100",
    },
    info: {
      icon: Info,
      wrapper:
        "bg-sky-50/95 border-sky-200/90 text-sky-950 shadow-sky-950/5 dark:bg-sky-500/10 dark:border-sky-500/20 dark:text-sky-100 dark:shadow-none",
      iconColor: "text-sky-600 dark:text-sky-400",
      descColor: "text-sky-800/90 dark:text-sky-200/90",
      closeBtn:
        "text-sky-600/80 hover:bg-sky-100 hover:text-sky-950 dark:text-sky-400/80 dark:hover:bg-sky-500/15 dark:hover:text-sky-100",
    },
  };

  const { icon: Icon, wrapper, iconColor, descColor, closeBtn } = toneMap[tone];

  return (
    <div
      role="status"
      className={cn(
        "group relative flex w-full max-w-md items-start gap-3 rounded-xl border p-4 shadow-lg backdrop-blur-sm transition-all",
        wrapper,
        className
      )}
    >
      <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", iconColor)} />

      <div className="flex-1 pr-1">
        <p className="text-sm font-semibold leading-tight">{title}</p>
        {description && (
          <p className={cn("mt-1 text-xs leading-relaxed", descColor)}>
            {description}
          </p>
        )}
        {action && <div className="mt-3">{action}</div>}
      </div>

      {onClose && (
        <button
          onClick={onClose}
          type="button"
          className={cn(
            "-mr-1 -mt-1 rounded-lg p-1 transition-colors focus:outline-none focus:ring-2 focus:ring-current/20",
            closeBtn
          )}
          aria-label="Fermer"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog = ({
  open,
  title,
  description,
  confirmLabel = "Confirmer",
  cancelLabel = "Annuler",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/25 dark:bg-black/60 p-4 backdrop-blur-sm transition-opacity"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-xl bg-surface p-6 shadow-xl border border-slate-100">
        <h2 className="text-base font-semibold text-slate-950">{title}</h2>
        <p className="mt-2 text-sm text-slate-500 leading-relaxed">{description}</p>
        <div className="mt-6 flex justify-end gap-2.5">
          <Button variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};