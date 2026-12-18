"use client";

import { useFavorites } from "@/components/FavoriteButton";
import { WordCard } from "@/components/WordCard";
import { favoritesStore } from "@/lib/favorites";

export function Favorites() {
  const favorites = useFavorites();

  if (favorites.length === 0) return null;

  return (
    <section aria-labelledby="favorites-title" className="mt-14 flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="favorites-title" className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Suas favoritas{" "}
            <span className="font-normal text-zinc-500 dark:text-zinc-400">({favorites.length})</span>
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Ficam salvas neste navegador. Toque na estrela de novo para remover.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Remover todas as palavras favoritas?")) favoritesStore.set([]);
          }}
          className="self-start rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 sm:self-auto dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Limpar favoritas
        </button>
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {favorites.map((word, index) => (
          <li key={word.word.toLowerCase()} className="flex">
            <WordCard word={word} index={index} />
          </li>
        ))}
      </ul>
    </section>
  );
}
