import { connection } from "next/server";
import { BffError, fetchWords } from "@/lib/bff";
import type { WordsErrorResponse, WordsResponse } from "@/types/word";

// Cada chamada precisa trazer palavras novas: nada de cache no navegador nem na CDN
const NO_STORE = { "Cache-Control": "no-store" };

/**
 * GET /api/words
 * O navegador chama o próprio site, e o servidor chama o BFF.
 * Assim não há CORS e a URL do BFF fica escondida.
 */
export async function GET() {
  // Garante que a rota rode a cada requisição e nunca seja pré-renderizada no build
  await connection();

  try {
    const body: WordsResponse = await fetchWords();
    return Response.json(body, { headers: NO_STORE });
  } catch (error) {
    const status = error instanceof BffError ? error.status : 500;
    const message =
      error instanceof BffError ? error.message : "Erro inesperado ao buscar as palavras.";
    console.error(`[api/words] ${message}`, error instanceof BffError ? "" : error);

    const body: WordsErrorResponse = { error: message };
    return Response.json(body, { status, headers: NO_STORE });
  }
}
