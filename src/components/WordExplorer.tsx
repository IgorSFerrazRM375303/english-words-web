"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { StatusPanel } from "@/components/StatusPanel";
import { WordCard } from "@/components/WordCard";
import { WordCardSkeleton } from "@/components/WordCardSkeleton";
import type { Word, WordsErrorResponse, WordsResponse, WordsSource } from "@/types/word";

const SKELETON_COUNT = 5;
// Depois desse tempo carregando, avisa que a geração pode demorar
const SLOW_NOTICE_MS = 5_000;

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

function WordGrid({ words }: { words: Word[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {words.map((word, index) => (
        <li key={`${word.word}-${index}`} className="flex">
          <WordCard word={word} index={index} />
        </li>
      ))}
    </ul>
  );
}

export function WordExplorer() {
  // "words" guarda as últimas palavras carregadas, para continuar exibindo-as se der erro
  const [state, setState] = useState<State>({ status: "loading", words: [] });
  const [isSlow, setIsSlow] = useState(false);
  const controllerRef = useRef<AbortController | null>(null);
  const slowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const load = useCallback(async () => {
    // Cancela uma busca anterior que ainda esteja em andamento
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    if (slowTimerRef.current) clearTimeout(slowTimerRef.current);
    slowTimerRef.current = setTimeout(() => setIsSlow(true), SLOW_NOTICE_MS);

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
    } finally {
      if (!controller.signal.aborted) {
        if (slowTimerRef.current) clearTimeout(slowTimerRef.current);
        setIsSlow(false);
      }
    }
  }, []);

  // Primeira busca ao abrir a página
  useEffect(() => {
    load();
    return () => {
      controllerRef.current?.abort();
      if (slowTimerRef.current) clearTimeout(slowTimerRef.current);
    };
  }, [load]);

  function reload() {
    setState((previous) => ({ status: "loading", words: previous.words }));
    load();
  }

  const isLoading = state.status === "loading";

  // Texto anunciado por leitores de tela; o erro já é anunciado pelo painel (role="alert")
  let announcement = "";
  if (isLoading) announcement = "Carregando novas palavras.";
  if (state.status === "success" && state.words.length > 0) {
    announcement =
      `${state.words.length} novas palavras carregadas: ` +
      `${state.words.map((w) => w.word).join(", ")}.` +
      (state.source === "fallback" ? " Palavras da nossa lista, o gerador está indisponível." : "");
  }

  return (
    <section aria-labelledby="words-title" className="flex flex-col gap-6">
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>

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
          onClick={reload}
          disabled={isLoading}
          className="rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Gerando..." : "Gerar novas palavras"}
        </button>
      </div>

      {isLoading && (
        <>
          {isSlow && (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Gerando palavras com IA. Isso pode levar alguns segundos...
            </p>
          )}
          {/* Oculto para leitores de tela: o carregamento é anunciado pela região role="status" */}
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true" data-skeleton>
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <li key={index} className="flex">
                <WordCardSkeleton />
              </li>
            ))}
          </ul>
        </>
      )}

      {state.status === "error" && (
        <>
          <StatusPanel
            variant="error"
            title="Não conseguimos carregar novas palavras"
            message={state.message}
            actionLabel="Tentar de novo"
            onAction={reload}
          />
          {state.words.length > 0 && (
            <>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Enquanto isso, estas são as últimas palavras carregadas:
              </p>
              <WordGrid words={state.words} />
            </>
          )}
        </>
      )}

      {state.status === "success" &&
        (state.words.length > 0 ? (
          <WordGrid words={state.words} />
        ) : (
          <StatusPanel
            variant="empty"
            title="Nenhuma palavra por aqui"
            message="O serviço não retornou palavras desta vez."
            actionLabel="Gerar palavras"
            onAction={reload}
          />
        ))}
    </section>
  );
}
