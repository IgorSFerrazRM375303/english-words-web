# English Words

Site para estudo de vocabulário em inglês. A cada clique, mostra 5 palavras novas, cada uma com a explicação em português e uma frase de exemplo em inglês. As palavras são geradas por IA (Google Gemini) através de uma API própria.

Projeto da disciplina **Front-end Engineering** do MBA FIAP (turma 11AOJR).

| | Link |
|---|---|
| Site | https://english-words-web-jet.vercel.app |
| API de palavras (BFF) | https://english-words-bff.vercel.app |
| Repositório do site | https://github.com/IgorSFerrazRM375303/english-words-web |
| Repositório da API | https://github.com/IgorSFerrazRM375303/english-words-bff |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/site-escuro.png">
  <img alt="Página inicial do English Words com cinco cards de palavras em inglês, cada um com a explicação em português e uma frase de exemplo" src="docs/screenshots/site-claro.png">
</picture>

## Integrantes

| Nome | RM |
|---|---|
| Igor da Silva Ferraz | RM375303 |
| Bruna Carla Pereira | RM374640 |
| Felipe Henrique de Albuquerque | RM373300 |

## Funcionalidades

- **Palavras novas a cada clique**, com explicação em português e frase de exemplo em inglês.
- **Carregamento claro:** cards "fantasma" com o mesmo tamanho dos cards reais enquanto as palavras chegam. Se demorar mais de 5 segundos, aparece um aviso de que a IA ainda está gerando.
- **Erros tratados:** se a API falhar, aparece uma mensagem com o botão "Tentar de novo", e as palavras anteriores continuam na tela.
- **Funciona mesmo sem a IA:** quando o Gemini está indisponível, a API responde com palavras de uma lista fixa, e o site avisa que elas vêm dessa lista.
- **Favoritas:** a estrela de cada card guarda a palavra numa seção "Suas favoritas", salva no navegador (`localStorage`). Elas continuam lá depois de gerar novas palavras ou recarregar a página, e a lista se atualiza em todas as abas abertas.
- **Copiar o exemplo:** um botão copia a frase de exemplo para a área de transferência e confirma com "Copiado!".
- **Tema claro e escuro:** segue a preferência do sistema por padrão, e o seletor no topo permite fixar o claro ou o escuro. A escolha fica salva e é aplicada antes da página aparecer, sem piscar o tema errado.
- **Responsivo:** uma coluna no celular, duas no tablet e três no desktop.
- **Acessível:** navegação por teclado com foco visível, link para pular ao conteúdo, anúncio das novas palavras para leitores de tela, idioma das palavras marcado como inglês e respeito à preferência de reduzir animações.

## Stack

| Tecnologia | Uso |
|---|---|
| Next.js 16 (App Router) | Framework do site e rota de API interna |
| React 19 | Interface |
| TypeScript | Tipagem do código e do contrato com a API |
| Tailwind CSS 4 | Estilos, tema escuro e layout responsivo |
| ESLint | Padronização do código |
| GitHub Actions | Lint e build a cada Pull Request |
| Vercel | Hospedagem, com deploy automático a cada merge na `main` |

## Arquitetura

```mermaid
flowchart LR
    U[Navegador] -->|GET /api/words| W[Site Next.js<br/>Vercel]
    W -->|GET /ask| B[BFF Express<br/>Vercel]
    B -->|generateContent| G[Google Gemini]
    B -. falha ou limite .-> F[(Lista fixa)]
```

1. A página é gerada estaticamente no build, então o cabeçalho e o layout chegam prontos no HTML.
2. No navegador, o componente `WordExplorer` chama `/api/words`, uma rota do próprio site.
3. Essa rota roda no servidor da Vercel e chama o BFF em `/ask`. A resposta volta como `{ words, source }`, em que `source` diz se as palavras vieram do Gemini ou da lista fixa.

```
src/
├── app/
│   ├── layout.tsx            # HTML base, fontes, metadados, script do tema e link para pular ao conteúdo
│   ├── page.tsx              # Página inicial (estática)
│   ├── globals.css           # Tailwind, variante do tema escuro, foco visível e redução de animações
│   └── api/words/route.ts    # GET /api/words: chama o BFF pelo servidor
├── components/
│   ├── Header.tsx
│   ├── ThemeToggle.tsx       # Seletor de tema: sistema, claro ou escuro
│   ├── WordExplorer.tsx      # Busca as palavras e controla os estados da tela
│   ├── WordCard.tsx          # Card de uma palavra
│   ├── FavoriteButton.tsx    # Estrela de favoritar
│   ├── CopyButton.tsx        # Botão de copiar o exemplo
│   ├── Favorites.tsx         # Seção "Suas favoritas"
│   ├── WordCardSkeleton.tsx  # Card "fantasma" do carregamento
│   ├── StatusPanel.tsx       # Mensagens de erro e de lista vazia
│   └── Footer.tsx            # Integrantes e links
├── lib/
│   ├── bff.ts                # Chamada ao BFF, com tempo limite e validação
│   ├── localStore.ts         # Valor do localStorage acompanhado pelos componentes, sincronizado entre abas
│   ├── favorites.ts          # Palavras favoritas
│   └── theme.ts              # Tema escolhido e script que o aplica antes da primeira pintura
└── types/word.ts             # Tipos Word e da resposta de /api/words
```

## Decisões de arquitetura

### O navegador não chama o BFF diretamente

O site tem a própria rota `/api/words`, que chama o BFF pelo servidor. Assim:

- não há problema de CORS, porque o navegador só conversa com o próprio site;
- a URL do BFF fica numa variável só do servidor (`BFF_URL`, sem o prefixo `NEXT_PUBLIC_`) e não aparece no código enviado ao navegador;
- a rota valida a resposta do BFF e devolve erros com o status certo: 504 quando o BFF demora mais de 20 segundos, 502 quando ele falha ou responde fora do formato.

### Página estática, palavras buscadas no navegador

A página não espera o BFF para ser exibida: ela é gerada no build, e as palavras chegam depois. O cabeçalho aparece em menos de 1 segundo mesmo quando o Gemini leva vários segundos para responder. A rota `/api/words` envia `Cache-Control: no-store`, para que cada clique traga palavras novas, sem cache no navegador nem na CDN.

### Estados da tela

O `WordExplorer` trata quatro situações: carregando, sucesso, sucesso com a lista fixa e erro. Cada nova busca cancela a anterior, se ela ainda estiver em andamento, para que uma resposta antiga não substitua uma mais nova.

## Como executar localmente

Pré-requisito: Node.js 20.9 ou superior.

```bash
git clone https://github.com/IgorSFerrazRM375303/english-words-web.git
cd english-words-web
npm install
cp .env.example .env.local
npm run dev
```

O site abre em http://localhost:3000. Por padrão, o `.env.example` aponta para a API pública, então não é preciso subir o BFF.

Para usar o BFF na própria máquina, siga o [README do BFF](https://github.com/IgorSFerrazRM375303/english-words-bff#como-executar-localmente), suba-o numa porta diferente (por exemplo, `PORT=4000`) e ajuste o `.env.local`:

```bash
BFF_URL=http://localhost:4000
```

### Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento, com recarga ao salvar |
| `npm run build` | Build de produção |
| `npm start` | Executa o build de produção |
| `npm run lint` | Verifica o código com o ESLint |

### Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `BFF_URL` | Sim | URL do BFF de palavras. Usada só no servidor |

O arquivo `.env.local` não vai para o repositório. Use o `.env.example` como modelo.

## Deploy na Vercel

A Vercel detecta o Next.js sozinha, sem configuração extra.

1. Na Vercel, clique em **Add New → Project** e importe este repositório do GitHub.
2. Em **Environment Variables**, cadastre `BFF_URL` com a URL do BFF.
3. Clique em **Deploy**.

Não é preciso liberar o site no CORS do BFF: a chamada sai do servidor do site, e o CORS só vale para chamadas feitas pelo navegador.

Depois disso, cada merge na `main` publica em produção, e cada Pull Request ganha um link de prévia. Antes do merge, o GitHub Actions roda o lint e o build, e a `main` só aceita Pull Requests com essa verificação aprovada.

Pela linha de comando, o equivalente é:

```bash
npx vercel link
npx vercel env add BFF_URL production
npx vercel deploy --prod
```

## Métricas de Web Vitals (Lighthouse)

Medição feita com o Lighthouse 13.9 no site em produção, em 17/12/2026, já com as favoritas, o botão de copiar e o seletor de tema, com perfil limpo do navegador (equivalente a uma aba anônima). Rodamos 3 vezes em cada formato e registramos a execução mediana, escolhida pelo mesmo critério do Lighthouse (a mais próxima da mediana de FCP e do tempo até a página ficar interativa), porque os resultados variam entre execuções.

| Execução | 1 | 2 | 3 |
|---|---|---|---|
| Performance no celular | 96 | 98 | **96** |
| Performance no desktop | 100 | **100** | 100 |

| Categoria | Celular | Desktop |
|---|---|---|
| Performance | **96** | **100** |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |
| Navegação por agentes (Agentic Browsing) | 2/2 | 2/2 |

### Celular

Simula um celular intermediário: tela de 412 × 823 px, rede 4G lenta (150 ms de latência, ~1,6 Mbps) e processador 4 vezes mais lento.

![Relatório do Lighthouse no celular](docs/lighthouse/mobile.png)

### Desktop

Tela de 1350 × 940 px, rede rápida e processador sem redução.

![Relatório do Lighthouse no desktop](docs/lighthouse/desktop.png)

**Relatórios completos:** [celular (PDF)](docs/lighthouse/mobile.pdf) · [desktop (PDF)](docs/lighthouse/desktop.pdf) · versões interativas em HTML: [celular](docs/lighthouse/mobile.html) e [desktop](docs/lighthouse/desktop.html) (baixe o arquivo e abra no navegador).

### O que significa cada métrica

| Métrica | O que mede | Bom (celular) | Celular | Desktop |
|---|---|---|---|---|
| **FCP** (First Contentful Paint) | Tempo até aparecer o primeiro conteúdo na tela (texto ou imagem). Indica quando o usuário percebe que a página começou a carregar. | ≤ 1,8 s | 0,9 s | 0,3 s |
| **LCP** (Largest Contentful Paint) | Tempo até aparecer o maior elemento visível, normalmente o conteúdo principal. É a melhor medida de quando a página "parece pronta". | ≤ 2,5 s | 2,1 s | 0,3 s |
| **TBT** (Total Blocking Time) | Quanto tempo a tela ficou travada por JavaScript depois do FCP: para cada tarefa que passa de 50 ms, soma-se o que excede esses 50 ms. Nesse tempo, cliques e toques não respondem. | ≤ 200 ms | 180 ms | 40 ms |
| **CLS** (Cumulative Layout Shift) | Quanto o conteúdo "pula" de lugar enquanto a página carrega, como um botão que se move na hora do clique. É uma pontuação, não um tempo. | ≤ 0,1 | 0,001 | 0,001 |
| **Speed Index** | Velocidade com que o conteúdo visível vai sendo preenchido durante o carregamento. | ≤ 3,4 s | 2,5 s | 1,0 s |

LCP, CLS e INP formam os **Core Web Vitals**, as três métricas que o Google usa para avaliar a experiência de uma página. O **INP** (Interaction to Next Paint) mede quanto tempo a página leva para responder visualmente a um clique ou toque. Como depende de alguém interagir, ele não aparece na análise de carregamento do Lighthouse usada aqui; o **TBT** é a métrica de laboratório que melhor o representa.

### Análise

- **Todas as métricas na faixa ideal**, no celular e no desktop.
- **FCP baixo:** a página é gerada estaticamente no build. O cabeçalho chega pronto no HTML, e as palavras são buscadas depois, em `/api/words`.
- **LCP depende do tamanho das palavras:** normalmente o maior elemento da tela é o texto do cabeçalho, e o LCP fica em 0,9 s no celular (execuções 1 e 2). Quando a IA gera uma descrição longa, o card dela passa a ser o maior elemento, e o LCP vira o tempo de resposta da API. Foi o que aconteceu na execução registrada: 2,1 s, ainda abaixo do limite de 2,5 s.
- **CLS quase zero:** enquanto as palavras carregam, aparecem cards "fantasma" com o mesmo tamanho dos cards reais, então nada muda de lugar quando o conteúdo chega.
- **TBT entre 160 e 200 ms no celular:** vem quase todo da inicialização do React e do Next.js no processador simulado 4 vezes mais lento. A página inteira pesa 211 KB, e o Lighthouse não aponta JavaScript sem uso. Os extras acrescentaram cerca de 5 KB. Na medição anterior, sem eles, o TBT tinha dado 310 ms: a diferença vem da variação entre execuções, porque o TBT simulado depende da carga do processador da máquina que roda o teste, e não dos extras.
- **Acessibilidade 100:** contraste adequado nos temas claro e escuro, foco visível, link para pular ao conteúdo, idioma marcado e anúncio das novas palavras para leitores de tela.
