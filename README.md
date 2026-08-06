# Agência360 — versão HTML estática

Recriação de **agencia360.co.mz** em HTML/CSS/JS puro, sem WordPress, sem
frameworks e sem dependências. Segue o mesmo padrão do projecto irmão
`interdata-html` — a Agência360 é parte do mesmo grupo.

**22 páginas**, todas em português.

## Maqueta de proposta (branch `proposta-clara`)

Em `/proposta/` vive uma **segunda versão completa do site**, com uma
direcção visual diferente — clara e tipográfica, com alternador claro/escuro.
Serve-se ao lado da actual, no mesmo servidor:

```
http://127.0.0.1:8123/            site actual, fiel ao WordPress
http://127.0.0.1:8123/proposta/   maqueta da proposta
```

```bash
node build/imagens-proposta.js   # gera a arte de marcador em SVG
node build/proposta.js           # gera as 22 páginas da maqueta
node build/check-proposta.js     # valida ligações, meta e noindex
```

Usa **o mesmo `build/data.js`** do site actual: o conteúdo é único, só muda
a apresentação. Corrigir um texto corrige-o nas duas versões.

Todas as páginas da maqueta levam `noindex, nofollow` — o `check-proposta.js`
falha se alguma perder essa etiqueta. As imagens em `proposta/img/` são
composições geométricas nas cores da marca, **não são trabalhos reais**;
existem só para se ver a grelha povoada e saem quando entrarem as verdadeiras.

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
node build/build.js    # escreve as 22 páginas + sitemap.xml + robots.txt
node build/check.js    # verifica ligações partidas e meta em falta
```

Porquê um gerador: as 22 páginas partilham cabeçalho, rodapé e menu.
Mudar um número de telefone à mão seria mudá-lo em 22 ficheiros, e mais
tarde ou mais cedo um deles ficava para trás.

- **`build/data.js`** — todo o conteúdo: textos, serviços, FAQ, preços,
  contactos, equipa. **É aqui que se edita.**
- **`build/build.js`** — os moldes HTML.
- **`build/check.js`** — validação.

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
├── sitemap.xml  ·  robots.txt
├── build/          data.js · build.js · check.js
└── assets/
    ├── css/style.css      folha única, comentada por secções
    ├── js/main.js         vanilla, sem bibliotecas
    └── img/               logótipo, favicon, parceiros, artigos
```

## O blog **não** está aqui

O site original tem **32 artigos** em 9 categorias, com cerca de 60 mil
palavras. Ficou de fora desta fase, por decisão tomada com o número real à
frente. Enquanto não for migrado:

- os três artigos em destaque na página inicial **apontam para o WordPress**;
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
- Logótipo oficial e cores da marca — ver a tabela em «Fidelidade ao original». Estão todas em variáveis no topo de `style.css`.
- Equipa: Elísio Cuna, Arsénio Macamo, Elton Matsinhe, Arlindo M. Mandlate
  e Edite N. Panguana
- Botão flutuante de WhatsApp

## Fidelidade ao original

O layout, as cores, os tamanhos de letra e os espaçamentos **não são
aproximações**: foram extraídos do CSS que o Elementor gera
(`post-18.css`, `post-58.css`, `post-82.css` e as variáveis `--e-global-*`),
e estão comentados no topo de `style.css`. Os ícones são os mesmos Font
Awesome que o Elementor injecta, extraídos do HTML para `build/icones.js`.

| | |
|---|---|
| Navy das faixas | `#182951` |
| Vermelho | `#DB3647` |
| Lavanda dos cartões | `#E2E5F2` |
| Cinza do «Sobre Nós» | `#F5F5F5` |
| Títulos | Work Sans 700 |
| Corpo | Inter 400, 16px/1.5 |
| Hero | foto + `#182951` a 83% + padrão de pontos, `padding: 225px 0 150px` |
| Cartões de serviço | raio 20px, ícone em círculo à esquerda do título |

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
    Poppins, Inter *e* Work Sans com todos os pesos e itálicos. Aqui vão Work Sans e Inter, só nos pesos usados — o Poppins nem chegava a ser aplicado.
- Zero jQuery, zero Elementor, zero plugins. Uma folha de CSS (26 KB) e
    um ficheiro JS (7 KB). As páginas passaram de ~150 KB de HTML para
    12–31 KB.
- Ícones em SVG inline — sem icon font a bloquear o render.
- Imagens com `loading="lazy"` e `width`/`height`, para não haver saltos
    no layout.

## Melhorias em relação ao original

**SEO**
- `<title>`, `meta description` e `canonical` próprios nas 22 páginas —
  verificado pelo `check.js`.
- Open Graph e Twitter Card em todas as páginas.
- JSON-LD: `ProfessionalService` nas páginas institucionais, `Service` +
  `FAQPage` nas 15 páginas de serviço e sector. As perguntas frequentes
  podem aparecer directamente nos resultados do Google.
- `sitemap.xml` gerado (o do original estava **vazio** — o plugin produzia
  um `urlset` sem um único URL) e `robots.txt`.
- Migalhas de pão em todas as páginas internas.
- Ligação interna cruzada entre as 7 páginas por sector.

**Acessibilidade**
- Link «Saltar para o conteúdo», `aria-current` na página activa,
  `aria-expanded` no menu e nos acordeões, `aria-label` nos ícones-link.
- Estados `:focus-visible` visíveis.
- `prefers-reduced-motion` desliga animações e contadores.
- Um só `<h1>` por página — verificado pelo `check.js`.

**Responsividade**
- Menu lateral deslizante em ecrã estreito, com o submenu de Serviços a
  abrir por toque (em toque não há `:hover`).
- Tipografia fluida com `clamp()`, grelhas que colapsam sozinhas.
- Folha de estilos de impressão.

**Robustez**
- Sem JavaScript, o site continua legível e navegável: os acordeões abrem,
  os contadores mostram o valor final e o formulário submete.

## Antes de publicar — checklist

1. **Emblemas de parceiro.** O site exibe **Google Partner, Meta Business
   Partner, HubSpot Certified Partner e WordPress VIP**. São certificações
   verificáveis. Se a agência não as detém, **retire-as** — o array
   `parceiros` em `data.js`. Não é uma questão de design.
2. **Portfólio.** A página tem seis cartões marcados como «Projecto por
   publicar», com um aviso encarnado visível na página. Substitua pelo
   trabalho real no array `portfolio` e **apague o aviso** em `build.js`.
3. **Biografia do fundador.** Era lorem ipsum no original; ficou vazia.
4. **Redes sociais.** Só há Instagram (`agencia360.mz`). Se houver Facebook
   ou LinkedIn, acrescente em `data.js`.
5. **Imagem Open Graph.** Está a usar o ícone da marca. Uma imagem 1200×630
   desenhada para o efeito fica melhor quando o site é partilhado.
6. **Formulário.** É estático: abre o WhatsApp com a mensagem já escrita.
   Para receber por e-mail, ligue a Formspree, Netlify Forms ou um script
   PHP próprio — ver `main.js`, função do `#form-contacto`.
7. **Blog.** Decidir o que fazer aos 32 artigos, e não desligar o WordPress
   antes disso.

## Publicar

Copiar o conteúdo desta pasta (excepto `build/`) para a raiz do alojamento.
Sem passo de compilação no servidor, sem dependências, sem configuração.
Funciona igual em Apache, Nginx, IIS, cPanel, GitHub Pages, Netlify, Vercel
e Cloudflare Pages, porque todos servem o `index.html` de uma pasta por
omissão.

## Notas técnicas

- Fontes via Google Fonts. Para funcionar offline, descarregar os `.woff2`
  para `assets/fonts/` e declarar `@font-face`.
- As cores da marca estão todas em variáveis CSS no topo de `style.css`.
  Mudar ali muda o site todo.
