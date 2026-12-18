import { CopyButton } from "@/components/CopyButton";
import { FavoriteButton } from "@/components/FavoriteButton";
import type { Word } from "@/types/word";

interface WordCardProps {
  word: Word;
  index: number;
}

export function WordCard({ word, index }: WordCardProps) {
  return (
    <article className="flex flex-1 flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-baseline justify-between gap-3">
        <h3 lang="en" className="text-2xl font-bold tracking-tight first-letter:uppercase text-zinc-900 dark:text-zinc-50">
          {word.word}
        </h3>
        <div className="flex shrink-0 items-center gap-3 self-center">
          <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <FavoriteButton word={word} />
        </div>
      </div>

      <p className="text-zinc-700 dark:text-zinc-300">{word.description}</p>

      <figure className="mt-auto rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
        <figcaption className="mb-1 text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          Exemplo de uso
        </figcaption>
        <blockquote lang="en" className="italic text-zinc-800 dark:text-zinc-200">
          “{word.useCase}”
        </blockquote>
        <div className="mt-2 flex justify-end">
          <CopyButton text={word.useCase} label={`Copiar o exemplo de ${word.word}`} />
        </div>
      </figure>
    </article>
  );
}
