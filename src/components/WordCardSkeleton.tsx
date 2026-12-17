/** Card "fantasma" exibido enquanto as palavras carregam. Tem as proporções do WordCard
 * para a página não mudar de tamanho quando as palavras chegam (CLS). */
export function WordCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-1 motion-safe:animate-pulse flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="flex items-center justify-between">
        <div className="h-7 w-2/5 rounded-md bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-5 rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
      <div className="space-y-2.5 py-1">
        <div className="h-4 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
      <div className="mt-auto space-y-2.5 rounded-xl bg-zinc-100 p-4 dark:bg-zinc-800/60">
        <div className="h-3 w-1/3 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-4 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-700" />
      </div>
    </div>
  );
}
