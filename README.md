# Agência360 — versão HTML estática

Recriação de **agencia360.co.mz** em HTML/CSS/JS puro, sem WordPress, sem
frameworks e sem dependências. Segue o mesmo padrão do projecto irmão
`interdata-html` — a Agência360 é parte do mesmo grupo.

**22 páginas**, todas em português.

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
- Logótipo oficial e cores da marca, extraídas das variáveis do Elementor:
  `--navy #333787`, `--red #DB3647`, `--navy-ink #0E0F20`, `--text #64657D`,
  `--lavender #E2E5F2`. Estão todas no topo de `style.css`.
- Equipa: Elísio Cuna, Arsénio Macamo, Elton Matsinhe, Arlindo M. Mandlate
  e Edite N. Panguana
- Botão flutuante de WhatsApp

## Bugs do original que foram corrigidos

**Visíveis**

1. **O H1 da página inicial não se via.** «Agência Digital Mais Premiada de
   Moçambique» existia no HTML, mas o hero era um bloco azul vazio de ~370px
   com só o subtítulo e o botão. Aqui o título é o primeiro elemento do hero.
2. **Os contadores estavam presos a zero** — `0%`, `0`, `0+`, `0`. Nunca
   animavam. Agora animam ao entrar no ecrã (ver «Por confirmar» abaixo).
3. **Rodapé com «© 2022»**, quatro anos desactualizado. O ano passou a ser
   escrito pelo JavaScript.
4. **«Empresas atendida»** → «Empresas atendidas».
5. **Logótipos dos parceiros ligavam todos a `#`.** Deixaram de ser links.
6. **Página de portfólio vazia** — ver «Por confirmar».

**Textos colados da página errada**

O original tem parágrafos copiados entre páginas e nunca reescritos. Todos
estão assinalados com o comentário `CORRIGIDO` em `data.js`:

7. **Criação de Logótipos** — a secção «Porque investir num logotipo
   profissional?» trazia texto sobre **gestão de redes sociais**. Reescrita.
8. **Criação de Logótipos** — o título «O que é Branding e Design Gráfico?»
   aparecia sem texto por baixo. Retirado.
9. **Websites para Restaurantes** — a FAQ tinha a pergunta «Posso adicionar
   e gerir **imóveis** no website?», vinda da página de imobiliárias.
10. **Websites para Imobiliárias** — a secção de benefícios repetia o texto
    da página de **lojas online**. Reescrita.
11. **Websites Para ONGs** — os benefícios terminavam a falar em «aumentar
    **reservas**» e «divulgar **promoções**», da página de restaurantes.
12. **Sobre Nós** — a biografia do fundador era **lorem ipsum** («Commodo
    elementum, sed imperdiet nunc euismod etiam aliquet viverra.»). Retirada,
    em vez de traduzida — escreva a verdadeira.
13. **Sobre Nós** tinha **duas** secções de equipa, «Conheça a Nossa Equipa»
    e «Conheça nossa equipe», misturando português europeu e brasileiro.
    Ficou uma só.
14. **Websites para Hotéis** — «dirertamente» → «directamente».

**Desempenho**

15. **Três famílias de tipos, 18 variantes cada.** O original carregava
    Poppins, Inter *e* Work Sans com todos os pesos e itálicos. Aqui vão
    Poppins e Inter, só nos quatro pesos usados.
16. Zero jQuery, zero Elementor, zero plugins. Uma folha de CSS (26 KB) e
    um ficheiro JS (7 KB). As páginas passaram de ~150 KB de HTML para
    12–31 KB.
17. Ícones em SVG inline — sem icon font a bloquear o render.
18. Imagens com `loading="lazy"` e `width`/`height`, para não haver saltos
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

1. **Números das estatísticas.** Os contadores do original estavam presos a
   zero, por isso **não há valores verdadeiros para recuperar**. Os que estão
   lá (98%, 150+, 80+, 4.9) são **marcadores inventados**. Substitua-os no
   array `estatisticas` em `data.js` ou apague o array — a barra desaparece
   sozinha.
2. **Emblemas de parceiro.** O site exibe **Google Partner, Meta Business
   Partner, HubSpot Certified Partner e WordPress VIP**. São certificações
   verificáveis. Se a agência não as detém, **retire-as** — o array
   `parceiros` em `data.js`. Não é uma questão de design.
3. **Portfólio.** A página tem seis cartões marcados como «Projecto por
   publicar», com um aviso encarnado visível na página. Substitua pelo
   trabalho real no array `portfolio` e **apague o aviso** em `build.js`.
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
