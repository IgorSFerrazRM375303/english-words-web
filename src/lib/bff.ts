import type { Word, WordsResponse, WordsSource } from "@/types/word";

// O BFF desiste do Gemini em 18s (somando os modelos de reserva) e responde com a lista fixa; damos uma margem acima disso
const BFF_TIMEOUT_MS = 20_000;

/** Erro com a mensagem que pode ser mostrada ao usuário e o status HTTP sugerido. */
export class BffError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "BffError";
  }
}

function isWord(value: unknown): value is Word {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return ["word", "description", "useCase"].every(
    (field) => typeof item[field] === "string" && (item[field] as string).trim() !== "",
  );
}

/**
 * Busca palavras no BFF. Roda só no servidor: a URL do BFF vem de BFF_URL,
 * que não tem o prefixo NEXT_PUBLIC_ e por isso nunca chega ao navegador.
 */
export async function fetchWords(): Promise<WordsResponse> {
  const baseUrl = process.env.BFF_URL;
  if (!baseUrl) {
    throw new BffError("Serviço de palavras não configurado.", 500);
  }

  let response: Response;
  try {
    response = await fetch(`${baseUrl.replace(/\/+$/, "")}/ask`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(BFF_TIMEOUT_MS),
    });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    throw new BffError(
      timedOut
        ? "O serviço de palavras demorou demais para responder."
        : "Não foi possível conectar ao serviço de palavras.",
      timedOut ? 504 : 502,
    );
  }

  if (!response.ok) {
    throw new BffError(`O serviço de palavras respondeu com erro (${response.status}).`, 502);
  }

  const data: unknown = await response.json().catch(() => null);
  const words = Array.isArray(data) ? data.filter(isWord) : [];
  if (words.length === 0) {
    throw new BffError("O serviço de palavras retornou uma resposta inválida.", 502);
  }

  const source: WordsSource =
    response.headers.get("x-words-source") === "fallback" ? "fallback" : "gemini";

  return {
    words: words.map(({ word, description, useCase }) => ({ word, description, useCase })),
    source,
  };
}
