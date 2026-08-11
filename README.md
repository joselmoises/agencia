# Agência360 — versão HTML estática

Recriação de **agencia360.co.mz** em HTML/CSS/JS puro, sem WordPress, sem
frameworks e sem dependências.

**44 páginas**: as 22 em português na raiz e as mesmas 22 em inglês sob
`/en/`.

## Direcção visual

O site segue o **padrão de UI do projecto irmão `interdata-html`** — a
Agência360 é parte do mesmo grupo. Do Interdata vem a *estrutura*: as
grelhas, a escala tipográfica, os espaçamentos, os estados de interacção e
o vocabulário de componentes (`.eyebrow`, `.section`, `.card`, `.feature`,
`.stat`, `.step`, `.faq`, `.cta`, `.hero-card`).

**As cores e os tipos de letra continuam a ser os da Agência360.** São os
valores reais do site em produção, lidos das variáveis globais que o
Elementor publica (`--e-global-color-*`):

| | | |
|---|---|---|
| `#DB3647` | vermelho | acento — botões, eyebrows, links, contadores |
| `#333787` | azul do logótipo | segunda voz; fim do gradiente do hero |
| `#182951` | navy | hero, CTA, rodapé |
| `#0E0F20` | tinta | títulos |
| `#64657D` | texto | corpo |
| `#E2E5F2` | lavanda | fundos de secção e linhas |
| `#F5F5F5` | cinza | fundos alternados |
| `#00B9C5` · `#F2C94C` · `#343657` | | cores dos ícones de serviço |
| Títulos | Work Sans 700/800 | |
| Corpo | Inter 400/500/600/700 | |

Todas vivem em variáveis no topo de `assets/css/style.css`. Os valores
translúcidos usam os tokens `--brand-rgb`, `--navy-rgb` e `--indigo-rgb`,
para que **mudar uma cor ali a mude em todo o lado** — incluindo sombras,
gradientes e estados de *hover*. Não há um único valor de marca escrito à
mão no meio da folha.

Uma diferença deliberada face ao Interdata: os *eyebrows* dele são
monoespaçados (JetBrains Mono). Aqui levam o mesmo tratamento — maiúsculas,
`letter-spacing` largo, corpo pequeno — mas em Inter, para não carregar uma
terceira família de tipos só por causa deles.

## Correr localmente

As páginas são pastas com `index.html` dentro, para dar URLs limpos. Isso
significa que abrir o ficheiro com duplo clique **não navega** — `file://`
não resolve pastas para o seu `index.html`. É preciso servir a pasta:

```bash
python -m http.server 8123
# depois: http://127.0.0.1:8123
```

## Gerar o site

O HTML **não se edita à mão** — é gerado.

```bash
node build/build.js    # escreve as 44 páginas + sitemap.xml + robots.txt
node build/check.js    # verifica ligações partidas e meta em falta
```

Porquê um gerador: as 44 páginas partilham cabeçalho, rodapé e menu.
Mudar um número de telefone à mão seria mudá-lo em 44 ficheiros, e mais
tarde ou mais cedo um deles ficava para trás.

- **`build/data.js`** · **`build/data.en.js`** — o catálogo: serviços,
  sectores, FAQ, preços, equipa, páginas legais. **É aqui que se edita o
  conteúdo.**
- **`build/textos.pt.js`** · **`build/textos.en.js`** — os textos de
  interface (menus, botões, cabeçalhos de secção) e a cópia das páginas
  institucionais. Os dois ficheiros têm exactamente as mesmas chaves.
- **`build/build.js`** — os moldes HTML. Não tem uma única palavra escrita
  à mão: tudo vem de `T` (textos) ou de `D` (catálogo).
- **`build/icones.js`** — os SVGs, extraídos do Font Awesome que o
  Elementor injectava.
- **`build/check.js`** — validação: ligações internas, `<title>`,
  `meta description`, `canonical` e um só `<h1>` por página.

## Estrutura

```
agencia360-html/
├── index.html                          /
├── sobre-nos/                          /sobre-nos/
├── servicos/                           /servicos/            hub
│   ├── criacao-de-websites-mocambique/
│   │   ├── websites-para-advogados/    ── 7 páginas por sector ──
│   │   ├── websites-para-clinicas/
│   │   ├── websites-para-restaurantes/
│   │   ├── websites-para-hoteis/
│   │   ├── websites-para-imobiliarias/
│   │   ├── website-para-ongs/
│   │   └── websites-para-construcao-civil/
│   ├── criacao-de-logotipos/           ── 8 páginas de serviço ──
│   ├── criacao-de-lojas-online/
│   ├── gestao-de-redes-sociais/
│   ├── criacao-de-e-mail-profissional/
│   ├── branding-e-design-grafico/
│   ├── hospedagem-de-sites/
│   └── producao-videos-institucionais-mocambique/
├── portfolio/  ·  contacto/
├── politicas-de-privacidade/  ·  termos-e-condicoes/
├── en/                                 as mesmas 22 páginas em inglês
│   ├── about-us/  ·  services/  ·  portfolio/  ·  contact/
│   ├── privacy-policy/  ·  terms-and-conditions/
│   └── services/website-development-mozambique/websites-for-…/
├── sitemap.xml  ·  robots.txt
├── build/          data.js · data.en.js · textos.pt.js · textos.en.js
│                   build.js · icones.js · check.js
└── assets/
    ├── css/style.css      folha única, comentada por secções
    ├── js/main.js         vanilla, sem bibliotecas
    └── img/               logótipo, favicon, parceiros, artigos
```

Cada página de serviço tem: cabeçalho com migalhas de pão, visão geral em
duas colunas com barra lateral que liga aos restantes serviços, o que está
incluído, sectores atendidos, o processo, o artigo do blog que responde à
dúvida daquele serviço, FAQ e CTA.

## Duas línguas

O português vive na raiz e o inglês em `/en/`. Não são dois sites: são os
mesmos moldes corridos duas vezes, com dois pares de ficheiros de conteúdo.

Os **slugs também são traduzidos** — `/servicos/hospedagem-de-sites/`
corresponde a `/en/services/web-hosting/`. Um URL inglês com palavras
portuguesas não se posiciona em pesquisas inglesas, e é aí que está o
ganho de ter a versão.

As páginas equivalentes nas duas línguas partilham uma **chave** (`home`,
`servico:hospedagem-de-sites`, `sector:websites-para-hoteis`). A chave é
sempre o slug português, e é ela que permite ao alternador de idioma e às
etiquetas `hreflang` saberem para onde apontar. Nos ficheiros ingleses,
o campo `ref` de cada serviço, sector e página legal guarda essa chave.

Daí vem o que se ganhou face a pôr as duas versões lado a lado à mão:

- **`hreflang` em todas as páginas**, mais `x-default` a apontar para o
  português. O Google serve a versão certa a cada visitante em vez de
  tratar as duas como conteúdo duplicado.
- **O alternador de idioma leva à página equivalente**, não à página
  inicial. Quem está a ler sobre alojamento continua a ler sobre
  alojamento.
- **Um só `sitemap.xml`**, com as alternativas declaradas em cada `<url>`.
- **Um só `main.js`**: as duas frases de interface que ele escreve
  escolhem-se pelo `lang` do `<html>`.

### Acrescentar uma terceira língua

Copiar `data.en.js` e `textos.en.js`, traduzir, e acrescentar uma linha ao
array `IDIOMAS` no topo do `build.js`. Mais nada — as rotas, o alternador,
os `hreflang` e o sitemap saem de lá.

Três cuidados ao editar os ficheiros ingleses:

1. `icone`, `cor`, `destaque`, `mostrarProcesso` e `mostrarLanders` são
   estrutura, não texto. Se divergirem do `data.js`, as duas versões
   deixam de ter o mesmo aspecto.
2. `textos.en.js` tem de ter **as mesmas chaves** que `textos.pt.js`. Uma
   chave em falta não rebenta o build — aparece `undefined` na página.
3. Mudar um slug inglês muda o URL. Se a página já estiver indexada, é
   preciso um redireccionamento no alojamento.

### O que fica em português na versão inglesa

Os **32 artigos do blog** estão em português e continuam no WordPress. Nas
páginas inglesas, o rótulo do bloco de leitura relacionada diz «Related
reading (in Portuguese)» e a introdução da secção de artigos avisa do
mesmo — mais honesto do que deixar o leitor descobri-lo depois do clique.

## O blog **não** está aqui

O site original tem **32 artigos** em 9 categorias, com cerca de 60 mil
palavras. Ficou de fora desta fase, por decisão tomada com o número real à
frente. Enquanto não for migrado:

- os três artigos em destaque na página inicial **apontam para o WordPress**;
- cada página de serviço liga ao artigo correspondente, também no WordPress
  (o mapa está em `artigosPorServico`, em `data.js` — um sítio só);
- o link «Blog» no rodapé **aponta para o WordPress**.

Ou seja, o WordPress tem de continuar no ar, ou estes links partem. Quando
decidir o que fazer ao blog, há três caminhos: migrar tudo à mão (mau para
manutenção), migrar só os artigos que trazem tráfego, ou passar o blog para
um gerador como Eleventy ou Hugo, com os artigos em Markdown.

## O que foi mantido do original

- Estrutura de navegação completa, incluindo o submenu de Serviços
- Todos os textos de serviços, sectores, FAQ e páginas legais
- Preços reais da hospedagem (850 / 1500 / 3000 MT)
- Contactos reais: `info@agencia360.co.mz`, +258 86 661 0649 e 83 328 2000,
  Av. Kim Ill Sung nº 520, Maputo
- Logótipo oficial e as cores da marca — ver a tabela acima
- Equipa: Elísio Cuna, Arsénio Macamo, Elton Matsinhe, Arlindo M. Mandlate
  e Edite N. Panguana
- Botão flutuante de WhatsApp

## Bugs do original que foram corrigidos

**Visíveis**

1. **Rodapé com «© 2022»**, quatro anos desactualizado. O ano passou a ser
   escrito pelo JavaScript.
2. **«Empresas atendida»** → «Empresas atendidas».
3. **Logótipos dos parceiros ligavam todos a `#`.** Deixaram de ser links.
4. **Página de portfólio vazia** — ver a checklist.

**Duas coisas que parecem bugs e não são**

Numa primeira análise dei como partidos o H1 do hero e os contadores. Estava
errado, e fica registado para não se repetir o engano:

- **O H1 do hero** tem a classe `elementor-invisible` com `_animation:
  fadeInUp` — é uma animação de entrada, que põe `opacity: 0` até o elemento
  entrar no ecrã. Numa captura estática nunca dispara. Para um visitante real
  o título aparece normalmente.
- **Os contadores** têm os valores reais nos atributos `data-to-value`:
  **99%, 700, 120+ e 4.9**. Só não animam numa captura, pela mesma razão.
  São estes os números usados aqui.

**Textos colados da página errada**

O original tem parágrafos copiados entre páginas e nunca reescritos. Todos
estão assinalados com o comentário `CORRIGIDO` em `data.js`:

5. **Criação de Logótipos** — a secção «Porque investir num logotipo
   profissional?» trazia texto sobre **gestão de redes sociais**. Reescrita.
6. **Criação de Logótipos** — o título «O que é Branding e Design Gráfico?»
   aparecia sem texto por baixo. Retirado.
7. **Websites para Restaurantes** — a FAQ tinha a pergunta «Posso adicionar
   e gerir **imóveis** no website?», vinda da página de imobiliárias.
8. **Websites para Imobiliárias** — a secção de benefícios repetia o texto
   da página de **lojas online**. Reescrita.
9. **Websites Para ONGs** — os benefícios terminavam a falar em «aumentar
   **reservas**» e «divulgar **promoções**», da página de restaurantes.
10. **Sobre Nós** — a biografia do fundador era **lorem ipsum** («Commodo
    elementum, sed imperdiet nunc euismod etiam aliquet viverra.»). Retirada,
    em vez de traduzida — escreva a verdadeira.
11. **Sobre Nós** tinha **duas** secções de equipa, «Conheça a Nossa Equipa»
    e «Conheça nossa equipe», misturando português europeu e brasileiro.
    Ficou uma só.
12. **Websites para Hotéis** — «dirertamente» → «directamente».

**Desempenho**

- **Três famílias de tipos, 18 variantes cada.** O original carregava
  Poppins, Inter *e* Work Sans com todos os pesos e itálicos. Aqui vão Work
  Sans e Inter, só nos pesos usados — o Poppins nem chegava a ser aplicado.
- Zero jQuery, zero Elementor, zero plugins. Uma folha de CSS (37 KB) e um
  ficheiro JS (7 KB). As páginas passaram de ~150 KB de HTML para 22–47 KB,
  33 KB em média.
- **O hero deixou de ser fotografia.** Era uma imagem de 469 KB com uma
  sobreposição navy a 83% por cima — quase toda tapada. Agora é um gradiente
  em CSS com o padrão de pontos também em CSS: mesmo efeito, zero bytes.
- Ícones em SVG inline — sem icon font a bloquear o render.
- Imagens com `loading="lazy"` e `width`/`height`, para não haver saltos
  no layout.

## Melhorias em relação ao original

**SEO**
- `<title>`, `meta description` e `canonical` próprios nas 44 páginas —
  verificado pelo `check.js`.
- Open Graph e Twitter Card em todas as páginas.
- **Versão inglesa completa**, com slugs traduzidos, `hreflang` recíproco
  em todas as páginas e `x-default` no português — ver «Duas línguas».
- JSON-LD: `ProfessionalService` nas páginas institucionais, `Service` +
  `FAQPage` nas 15 páginas de serviço e sector, em cada língua. As
  perguntas frequentes podem aparecer directamente nos resultados do
  Google.
- `sitemap.xml` gerado (o do original estava **vazio** — o plugin produzia
  um `urlset` sem um único URL) e `robots.txt`. Cada `<url>` declara as
  suas alternativas de idioma.
- Migalhas de pão em todas as páginas internas.
- Barra lateral em cada página de serviço, a ligar às outras oito.
- Ligação interna cruzada entre as 7 páginas por sector.
- Cada serviço liga ao artigo do blog que responde à sua dúvida — 32
  artigos que hoje não recebem uma única visita a partir do site.

**Conteúdo novo**
- Barra superior com e-mail, telefone, morada e horário acima da dobra.
- Faixa de meios de pagamento aceites (M-Pesa, e-Mola, mKesh, cartão,
  transferência) — é a primeira pergunta de quem compra em Moçambique.
- Cartão «O que fazemos» no hero, em vez de uma foto de stock.
- Secção «Como Trabalhamos» também na página inicial.
- Botão de voltar ao topo.
- Alternador PT/EN na barra superior e na gaveta — o original é só
  português.

**Acessibilidade**
- Link «Saltar para o conteúdo», `aria-current` na página activa,
  `aria-expanded` no menu, `aria-label` nos ícones-link.
- No alternador de idioma, a língua corrente é texto e não link — apontar
  para a página onde já se está é ruído para quem navega por teclado. Os
  links levam `lang` e `hreflang`, e o nome completo da língua fica em
  `.sr-only` para os leitores de ecrã não terem de adivinhar «EN».
- Os acordeões da FAQ são `<details>`/`<summary>` nativos — abrem sem
  JavaScript e são anunciados correctamente pelos leitores de ecrã.
- Estados `:focus-visible` visíveis. A gaveta de navegação fica
  `visibility: hidden` enquanto fechada, para os seus links não entrarem na
  ordem de tabulação fora do ecrã.
- `prefers-reduced-motion` desliga animações e contadores.
- Um só `<h1>` por página — verificado pelo `check.js`.

**Responsividade**
- Gaveta lateral em ecrã estreito, com o submenu de Serviços em acordeão.
- Tipografia fluida com `clamp()`, grelhas que colapsam sozinhas.
- Texto justificado com hifenização nas colunas largas de prosa; até 640 px
  volta a alinhamento à esquerda, porque em colunas estreitas a justificação
  abre «rios» de espaço em branco.
- Folha de estilos de impressão.

**Robustez**
- Sem JavaScript, o site continua legível e navegável: os acordeões abrem,
  os contadores mostram o valor final e o formulário submete.

## Antes de publicar — checklist

1. **Emblemas de parceiro.** O `data.js` lista **cinco** (Google Partner,
   Meta, HubSpot, Google Analytics e WordPress VIP), mas o site em produção
   só mostra **três** — Google Partner, Meta e HubSpot. São certificações
   verificáveis: confirme quais a agência detém e retire as restantes do
   array `parceiros`. Não é uma questão de design.
2. **Portfólio.** A página tem seis cartões marcados como «Projecto por
   publicar», com um aviso encarnado visível na página. Substitua pelo
   trabalho real no array `portfolio` — nos **dois** ficheiros de dados —
   e **apague o aviso** (chave `portfolio.aviso` em `textos.pt.js` e
   `textos.en.js`, mais o `<p class="notice">` em `build.js`).
3. **Logótipo em branco.** O «agência» do logótipo é azul escuro e não se lê
   sobre o navy do rodapé, por isso está assente num chip branco. Uma
   variante branca do logótipo (como a `logo-branco.png` do Interdata)
   ficaria melhor — basta pô-la em `assets/img/` e trocar a referência no
   `footer()` do `build.js`.
4. **Biografia do fundador.** Era lorem ipsum no original; ficou vazia.
5. **Redes sociais.** Só há Instagram (`agencia360.mz`). Se houver Facebook
   ou LinkedIn, acrescente em `data.js`.
6. **Imagem Open Graph.** Está a usar o ícone da marca. Uma imagem 1200×630
   desenhada para o efeito fica melhor quando o site é partilhado.
7. **Formulário.** É estático: abre o WhatsApp com a mensagem já escrita.
   Para receber por e-mail, ligue a Formspree, Netlify Forms ou um script
   PHP próprio — ver `main.js`, função do `#form-contacto`.
8. **Blog.** Decidir o que fazer aos 32 artigos, e não desligar o WordPress
   antes disso.

Todas as imagens em `assets/img/` são servidas. Se acrescentar uma e depois
mudar de ideias, confirme antes de a deixar lá: `hero-bg.jpeg`, `cta-bg.jpg`
e `dot-pattern.png` ficaram órfãs quando o hero passou a gradiente, e foram
apagadas — estão no histórico do git se precisar delas.

## Publicar

Copiar o conteúdo desta pasta (excepto `build/`) para a raiz do alojamento.
Sem passo de compilação no servidor, sem dependências, sem configuração.
Funciona igual em Apache, Nginx, IIS, cPanel, GitHub Pages, Netlify, Vercel
e Cloudflare Pages, porque todos servem o `index.html` de uma pasta por
omissão.

## Notas técnicas

- Fontes via Google Fonts. Para funcionar offline, descarregar os `.woff2`
  para `assets/fonts/` e declarar `@font-face`.
- O CSS usa `rgb(var(--token) / alpha)`, suportado por todos os navegadores
  actuais. Se precisar de suportar navegadores anteriores a 2021, troque por
  valores `rgba()` literais.
