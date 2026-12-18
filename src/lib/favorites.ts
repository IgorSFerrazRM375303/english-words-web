import { createLocalStore } from "@/lib/localStore";
import type { Word } from "@/types/word";

const MAX_FAVORITES = 100;
const EMPTY: Word[] = [];

function isWord(value: unknown): value is Word {
  if (!value || typeof value !== "object") return false;
  const { word, description, useCase } = value as Record<string, unknown>;
  return typeof word === "string" && typeof description === "string" && typeof useCase === "string";
}

/** Palavras favoritas, da mais recente para a mais antiga. */
export const favoritesStore = createLocalStore<Word[]>(
  "english-words:favorites",
  EMPTY,
  (raw) => {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isWord) : EMPTY;
  },
  (words) => (words.length === 0 ? null : JSON.stringify(words)),
);

const sameWord = (a: Word, b: Word) => a.word.trim().toLowerCase() === b.word.trim().toLowerCase();

export function isFavorite(favorites: Word[], word: Word) {
  return favorites.some((favorite) => sameWord(favorite, word));
}

/** Adiciona a palavra às favoritas ou, se já estiver lá, remove. */
export function toggleFavorite(word: Word) {
  const favorites = favoritesStore.getSnapshot();
  const next = isFavorite(favorites, word)
    ? favorites.filter((favorite) => !sameWord(favorite, word))
    : [{ word: word.word, description: word.description, useCase: word.useCase }, ...favorites].slice(
        0,
        MAX_FAVORITES,
      );
  favoritesStore.set(next);
}
