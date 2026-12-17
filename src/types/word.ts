/** Palavra retornada pelo BFF. */
export interface Word {
  /** Palavra em inglês */
  word: string;
  /** Explicação do significado, em português */
  description: string;
  /** Frase de exemplo em inglês */
  useCase: string;
}

/** Origem das palavras: geradas pelo Gemini ou sorteadas da lista fixa do BFF. */
export type WordsSource = "gemini" | "fallback";

/** Resposta de GET /api/words em caso de sucesso. */
export interface WordsResponse {
  words: Word[];
  source: WordsSource;
}

/** Resposta de GET /api/words em caso de erro. */
export interface WordsErrorResponse {
  error: string;
}
