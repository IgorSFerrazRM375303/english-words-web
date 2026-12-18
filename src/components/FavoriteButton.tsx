"use client";

import { useSyncExternalStore } from "react";
import { favoritesStore, isFavorite, toggleFavorite } from "@/lib/favorites";
import type { Word } from "@/types/word";

export function useFavorites() {
  return useSyncExternalStore(
    favoritesStore.subscribe,
    favoritesStore.getSnapshot,
    favoritesStore.getServerSnapshot,
  );
}

export function FavoriteButton({ word }: { word: Word }) {
  const favorite = isFavorite(useFavorites(), word);

  return (
    <button
      type="button"
      aria-pressed={favorite}
      aria-label={`Favoritar ${word.word}`}
      title={favorite ? "Remover das favoritas" : "Favoritar"}
      onClick={() => toggleFavorite(word)}
      className={`-m-2 rounded-full p-2 transition-colors ${
        favorite
          ? "text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
          : "text-zinc-500 hover:text-amber-600 dark:text-zinc-500 dark:hover:text-amber-400"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-6"
        fill={favorite ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinejoin="round"
      >
        <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />
      </svg>
    </button>
  );
}
