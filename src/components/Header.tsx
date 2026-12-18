import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-10 sm:py-14">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Vocabulário em inglês
          </p>
          <ThemeToggle />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
          English Words
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          A cada clique, cinco palavras novas em inglês, com a explicação em português e uma frase
          de exemplo para você ver a palavra em uso.
        </p>
      </div>
    </header>
  );
}
