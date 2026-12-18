import { Favorites } from "@/components/Favorites";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WordExplorer } from "@/components/WordExplorer";

// Página estática: cabeçalho e rodapé saem prontos do build; as palavras são buscadas
// no navegador, em /api/words, depois que a página aparece (bom para o LCP)
export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <WordExplorer />
        <Favorites />
      </main>
      <Footer />
    </>
  );
}
