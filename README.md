# English Words

Site para estudo de vocabulário em inglês (Next.js + Tailwind) - FIAP Front-end Engineering.

**Site:** https://english-words-web-jet.vercel.app

## Métricas de Web Vitals (Lighthouse)

Medição feita com o Lighthouse 13.9 no site em produção, em 17/12/2026, com perfil limpo do navegador (equivalente a uma aba anônima). Rodamos 3 vezes em cada formato e registramos a execução mediana, porque a nota de performance varia um pouco entre execuções.

| Categoria | Celular | Desktop |
|---|---|---|
| Performance | **93** | **100** |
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
| **LCP** (Largest Contentful Paint) | Tempo até aparecer o maior elemento visível, normalmente o conteúdo principal. É a melhor medida de quando a página "parece pronta". | ≤ 2,5 s | 0,9 s | 0,3 s |
| **TBT** (Total Blocking Time) | Quanto tempo a tela ficou travada por JavaScript depois do FCP: para cada tarefa que passa de 50 ms, soma-se o que excede esses 50 ms. Nesse tempo, cliques e toques não respondem. | ≤ 200 ms | 310 ms | 10 ms |
| **CLS** (Cumulative Layout Shift) | Quanto o conteúdo "pula" de lugar enquanto a página carrega, como um botão que se move na hora do clique. É uma pontuação, não um tempo. | ≤ 0,1 | 0,001 | 0,001 |
| **Speed Index** | Velocidade com que o conteúdo visível vai sendo preenchido durante o carregamento. | ≤ 3,4 s | 2,4 s | 1,0 s |

LCP, CLS e INP formam os **Core Web Vitals**, as três métricas que o Google usa para avaliar a experiência de uma página. O **INP** (Interaction to Next Paint) mede quanto tempo a página leva para responder visualmente a um clique ou toque. Como depende de alguém interagir, ele não aparece na análise de carregamento do Lighthouse usada aqui; o **TBT** é a métrica de laboratório que melhor o representa.

### Análise

- **LCP e FCP baixos:** a página é gerada estaticamente no build. O cabeçalho, que é o maior elemento da tela, chega pronto no HTML, e as palavras são buscadas depois, em `/api/words`.
- **CLS quase zero:** enquanto as palavras carregam, aparecem cards "fantasma" com o mesmo tamanho dos cards reais, então nada muda de lugar quando o conteúdo chega.
- **TBT de 310 ms no celular:** é o único ponto fora da faixa ideal. Vem quase todo da inicialização do React e do Next.js no processador simulado 4 vezes mais lento; no desktop, a mesma página tem 10 ms. O Lighthouse não aponta JavaScript sem uso, e a página inteira pesa 206 KB. Reduzir esse tempo exigiria tirar o React da página, o que não compensa com a nota já na faixa verde (90 a 100).
- **Acessibilidade 100:** contraste adequado nos temas claro e escuro, foco visível, link para pular ao conteúdo, idioma marcado e anúncio das novas palavras para leitores de tela.
