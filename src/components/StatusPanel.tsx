interface StatusPanelProps {
  variant: "error" | "empty";
  title: string;
  message: string;
  actionLabel: string;
  onAction: () => void;
}

const STYLES = {
  error: "border-red-200 bg-red-50 dark:border-red-900/60 dark:bg-red-950/30",
  empty: "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900",
};

const TITLE_STYLES = {
  error: "text-red-800 dark:text-red-300",
  empty: "text-zinc-900 dark:text-zinc-50",
};

/** Painel para os estados de erro e de lista vazia, sempre com uma ação para tentar de novo. */
export function StatusPanel({ variant, title, message, actionLabel, onAction }: StatusPanelProps) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`flex flex-col items-start gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between ${STYLES[variant]}`}
    >
      <div>
        <p className={`font-semibold ${TITLE_STYLES[variant]}`}>{title}</p>
        <p className="mt-1 text-zinc-700 dark:text-zinc-300">{message}</p>
      </div>
      <button
        type="button"
        onClick={onAction}
        className="shrink-0 rounded-full border border-zinc-300 bg-white px-5 py-2.5 font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
      >
        {actionLabel}
      </button>
    </div>
  );
}
