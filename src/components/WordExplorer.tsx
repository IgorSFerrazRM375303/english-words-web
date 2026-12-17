"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { WordCard } from "@/components/WordCard";
import type { Word, WordsErrorResponse, WordsResponse, WordsSource } from "@/types/word";

type State =
  | { status: "loading"; words: Word[] }
  | { status: "success"; words: Word[]; source: WordsSource }
  | { status: "error"; words: Word[]; message: string };

async function requestWords(signal: AbortSignal): Promise<WordsResponse> {
  const response = await fetch("/api/words", { cache: "no-store", signal });
  const body = (await response.json().catch(() => null)) as
    | WordsResponse
    | WordsErrorResponse
    | null;

  if (!response.ok || !body || !("words" in body)) {
    throw new Error(
      body && "error" in body ? body.error : "Não foi possível carregar as palavras.",
    );
  }
  return body;
}

export function WordExplorer() {
  const [state, setState] = useState<State>({ status: "loading", words: [] });
  const controllerRef = useRef<AbortController | null>(null);

  const load = useCallback(async () => {
    // Cancela uma busca anterior que ainda esteja em andamento
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const { words, source } = await requestWords(controller.signal);
      setState({ status: "success", words, source });
    } catch (error) {
      if (controller.signal.aborted) return;
      setState((previous) => ({
        status: "error",
        words: previous.words,
        message: error instanceof Error ? error.message : "Erro inesperado.",
      }));
    }
  }, []);

  // Primeira busca ao abrir a página
  useEffect(() => {
    load();
    return () => controllerRef.current?.abort();
  }, [load]);

  function handleNewWords() {
    setState((previous) => ({ status: "loading", words: previous.words }));
    load();
  }

  const isLoading = state.status === "loading";

  return (
    <section aria-labelledby="words-title" className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="words-title" className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Palavras de hoje
          </h2>
          {state.status === "success" && state.source === "fallback" && (
            <p className="mt-1 text-sm text-amber-700 dark:text-amber-400">
              O gerador de palavras está indisponível agora; mostrando palavras da nossa lista.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleNewWords}
          disabled={isLoading}
          className="rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Gerando..." : "Gerar novas palavras"}
        </button>
      </div>

      {state.status === "error" && (
        <p role="alert" className="text-red-700 dark:text-red-400">
          {state.message}
        </p>
      )}

      {isLoading && state.words.length === 0 ? (
        <p className="min-h-96 text-zinc-500">Carregando palavras...</p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy={isLoading}>
          {state.words.map((word, index) => (
            <li key={`${word.word}-${index}`} className="flex">
              <WordCard word={word} index={index} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
