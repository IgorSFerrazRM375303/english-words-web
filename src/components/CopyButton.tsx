"use client";

import { useEffect, useRef, useState } from "react";

const FEEDBACK_MS = 2_000;

type Status = "idle" | "copied" | "failed";

const LABELS: Record<Status, string> = {
  idle: "Copiar",
  copied: "Copiado!",
  failed: "Erro ao copiar",
};

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      // Sem permissão ou fora de HTTPS
      setStatus("failed");
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setStatus("idle"), FEEDBACK_MS);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        title={label}
        className="-m-1 flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {status === "copied" ? (
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          ) : (
            <>
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V5a1 1 0 0 1 1-1h9" />
            </>
          )}
        </svg>
        <span aria-hidden="true">{LABELS[status]}</span>
      </button>
      {/* Anuncia o resultado para leitores de tela */}
      <span role="status" className="sr-only">
        {status === "idle" ? "" : LABELS[status]}
      </span>
    </>
  );
}
