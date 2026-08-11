/* =========================================================================
   Agência360 — gerador do site estático.
   Corre com:  node build/build.js
   Lê o conteúdo de data.js / data.en.js e escreve o HTML na raiz.

   Porquê um gerador e não 44 ficheiros escritos à mão: o cabeçalho, o
   rodapé e o menu são iguais em todas as páginas. Mudar um contacto
   passaria a ser mudá-lo em 44 sítios — e mais tarde ou mais cedo um
   deles ficava para trás.

   Duas línguas, um só molde
   -------------------------
   O português vive na raiz (`/servicos/`) e o inglês em `/en/`
   (`/en/services/`). Cada idioma traz dois ficheiros:

     data.js     + textos.pt.js   → português
     data.en.js  + textos.en.js   → inglês

   Os moldes abaixo não têm uma única palavra escrita à mão: tudo vem de
   `T` (textos de interface) ou de `D` (catálogo). Acrescentar uma terceira
   língua é acrescentar dois ficheiros e uma linha em IDIOMAS.

   As páginas equivalentes nas duas línguas partilham uma *chave* (`home`,
   `servico:hospedagem-de-sites`, ...). É a chave que permite ao alternador
   de idioma e às etiquetas `hreflang` saberem para onde apontar.

   A apresentação segue o padrão de UI do projecto irmão `interdata-html`:
   as mesmas grelhas, a mesma escala tipográfica e o mesmo vocabulário de
   componentes (.eyebrow, .section, .card, .feature, .stat, .step, .faq,
   .cta). As cores e os tipos de letra continuam a ser os da Agência360.
   ========================================================================= */

const fs = require("fs");
const path = require("path");

const RAIZ = path.join(__dirname, "..");

/* Ordem importa: o primeiro é o idioma da raiz do site. */
const IDIOMAS = [
  { textos: require("./textos.pt"), dados: require("./data") },
  { textos: require("./textos.en"), dados: require("./data.en") },
];

/* --- Utilitários -------------------------------------------------------- */
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Profundidade da página -> prefixo relativo para assets e links. */
function rel(dir) {
  const n = dir === "" ? 0 : dir.split("/").length;
  return n === 0 ? "" : "../".repeat(n);
}

/** Junta segmentos de caminho, ignorando os vazios (a raiz do português). */
const junta = (...p) => p.filter(Boolean).join("/");

/** Identidade partilhada entre as duas línguas: o slug português. */
const chaveDe = (x) => x.ref || x.slug;

/* --- Ícones -------------------------------------------------------------
   São os mesmos Font Awesome que o Elementor injecta no site original,
   extraídos do HTML e guardados em icones.js. Ficam inline no HTML, sem
   icon font a bloquear o render.                                          */
const ICONES = require("./icones");

const ico = (nome) => {
  const i = ICONES[nome];
  if (!i) throw new Error(`ícone desconhecido: ${nome}`);
  return `<svg viewBox="${i.vb}" fill="currentColor" aria-hidden="true"><path d="${i.d}"/></svg>`;
};

/* Ícones de interface, desenhados a traço para acompanharem o texto. */
const linha = (d, w = 2.2) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

const SETA = linha(`<path d="M5 12h14M13 6l6 6-6 6"/>`);
const CARET = linha(`<path d="m6 9 6 6 6-6"/>`, 2.5);
const FECHAR = linha(`<path d="M18 6 6 18M6 6l12 12"/>`);
const SUBIR = linha(`<path d="M12 19V5M5 12l7-7 7 7"/>`);
const RELOGIO = linha(`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`, 2);

/* --- Rotas --------------------------------------------------------------
   Para cada idioma, o mapa `chave -> directório`. Construído antes de se
   escrever seja o que for, porque cada página precisa de saber onde vivem
   as suas equivalentes nas outras línguas.                                */
function rotas({ textos: T, dados: D }) {
  const base = T.caminhos.base;
  const dirServicos = junta(base, T.caminhos.servicos);
  const websites = D.servicos.find(
    (s) => chaveDe(s) === "criacao-de-websites-mocambique",
  );

  const mapa = {
    home: base,
    sobre: junta(base, T.caminhos.sobre),
    servicos: dirServicos,
    portfolio: junta(base, T.caminhos.portfolio),
    contacto: junta(base, T.caminhos.contacto),
  };
  D.servicos.forEach((s) => {
    mapa[`servico:${chaveDe(s)}`] = junta(dirServicos, s.slug);
  });
  D.landers.forEach((l) => {
    mapa[`sector:${chaveDe(l)}`] = junta(dirServicos, websites.slug, l.slug);
  });
  D.legais.forEach((l) => {
    mapa[`legal:${chaveDe(l)}`] = junta(base, l.slug);
  });
  return mapa;
}

const ROTAS = IDIOMAS.map(rotas);

/* =========================================================================
   Geração de um idioma. Tudo o que se segue vive dentro desta função para
   que `T`, `D` e `R` sejam os do idioma corrente.
   ========================================================================= */
function gerar(indice) {
  const { textos: T, dados: D } = IDIOMAS[indice];
  const { site } = D;
  const R = ROTAS[indice];

  /** URL relativo de uma chave de página, a partir da página actual. */
  const liga = (p, chave) => {
    const d = R[chave];
    if (d === undefined) throw new Error(`rota desconhecida: ${chave}`);
    return rel(p.dir) + (d ? d + "/" : "");
  };

  /** URL absoluto de um directório. */
  const absoluto = (dir) => `${site.url}/${dir ? dir + "/" : ""}`;

  /* --- Cabeça ----------------------------------------------------------- */
  function head(p) {
    const r = rel(p.dir);
    const canonical = absoluto(p.dir);

    /* Uma etiqueta por idioma, mais o x-default a apontar para o original. */
    const alternativas = IDIOMAS.map((L, i) => {
      const href = absoluto(ROTAS[i][p.chave]);
      const linhas = [
        `<link rel="alternate" hreflang="${L.textos.hreflang}" href="${href}">`,
      ];
      if (L.textos.omissao)
        linhas.push(`<link rel="alternate" hreflang="x-default" href="${href}">`);
      return linhas.join("\n");
    }).join("\n");

    const outrosLocales = IDIOMAS.filter((_, i) => i !== indice)
      .map(
        (L) =>
          `<meta property="og:locale:alternate" content="${L.textos.ogLocale}">`,
      )
      .join("\n");

    return `<!doctype html>
<html lang="${T.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.metaTitulo)}</title>
<meta name="description" content="${esc(p.metaDesc)}">
<link rel="canonical" href="${canonical}">
${alternativas}
<meta name="theme-color" content="#182951">

<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.nome)}">
<meta property="og:locale" content="${T.ogLocale}">
${outrosLocales}
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(p.metaTitulo)}">
<meta property="og:description" content="${esc(p.metaDesc)}">
<meta property="og:image" content="${site.url}/assets/img/icone.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.metaTitulo)}">
<meta name="twitter:description" content="${esc(p.metaDesc)}">
<meta name="twitter:image" content="${site.url}/assets/img/icone.png">

<link rel="icon" href="${r}assets/img/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="${r}assets/img/icone.png">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<!-- As duas famílias que o original de facto usa: Work Sans nos títulos
     (--e-global-typography-primary) e Inter no corpo. O WordPress carregava
     ainda Poppins, e as três com as 18 variantes cada — aqui vão só os
     pesos usados. -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Work+Sans:wght@700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}assets/css/style.css">
${p.jsonLd ? `<script type="application/ld+json">${JSON.stringify(p.jsonLd)}</script>` : ""}
</head>
<body>
<a class="skip" href="#conteudo">${esc(T.saltar)}</a>`;
  }

  /* --- Alternador de idioma --------------------------------------------
     O idioma corrente não é um link para si próprio: é texto. Os outros
     apontam para a *mesma* página na outra língua, não para a inicial —
     quem está a ler a página de hospedagem quer a de hospedagem.         */
  function idiomas(p, classe) {
    const itens = IDIOMAS.map((L, i) => {
      const t = L.textos;
      if (i === indice)
        return `<span aria-current="true">${esc(t.rotuloCurto)}</span>`;
      const href = rel(p.dir) + (ROTAS[i][p.chave] ? ROTAS[i][p.chave] + "/" : "");
      const titulo = t.codigo === "en" ? T.verEmIngles : T.verEmPortugues;
      return `<a href="${href}" hreflang="${t.hreflang}" lang="${t.lang}" title="${esc(titulo)}"><span class="sr-only">${esc(t.rotulo)}</span><span aria-hidden="true">${esc(t.rotuloCurto)}</span></a>`;
    }).join("");
    return `<div class="${classe}" role="group" aria-label="${esc(T.idioma)}">${itens}</div>`;
  }

  /* --- Barra superior ----------------------------------------------------
     Não existe no original. Põe o telefone e o e-mail acima da dobra, em vez
     de os esconder no rodapé.                                              */
  function topbar(p) {
    return `
<div class="topbar">
  <div class="container">
    <div class="topbar-info">
      <a href="mailto:${site.email}">${ico("envelope")}<span>${esc(site.email)}</span></a>
      <a href="tel:${site.telefoneHref}">${ico("phone-alt")}<span>${esc(site.telefone)}</span></a>
      <span>${ico("map-marker-alt")}${esc(site.morada)}, ${esc(site.cidade)}</span>
      <span>${RELOGIO}${esc(T.horario)}</span>
    </div>
    <div class="topbar-actions">
      ${idiomas(p, "langs")}
      <div class="topbar-social">
        <a href="${site.instagram}" target="_blank" rel="noopener" aria-label="${esc(T.aria.instagram(site.nome))}">${ico("instagram")}</a>
      </div>
    </div>
  </div>
</div>`;
  }

  /* --- Cabeçalho -------------------------------------------------------- */
  function header(p) {
    const r = rel(p.dir);
    /* A página inicial só está activa quando é ela mesma: em inglês vive em
       `/en/`, e um prefixo cego marcaria «Home» em todas as páginas. */
    const activo = (chave) => {
      const d = R[chave];
      const exacto = p.dir === d;
      const dentro = chave !== "home" && d !== "" && p.dir.startsWith(d + "/");
      return exacto || dentro ? ' aria-current="page"' : "";
    };

    const submenu = D.servicos
      .map(
        (s) =>
          `<li><a href="${liga(p, `servico:${chaveDe(s)}`)}"${activo(`servico:${chaveDe(s)}`)}>${esc(s.nav)}</a></li>`,
      )
      .join("\n          ");

    return `${topbar(p)}
<header class="header">
  <div class="container">
    <a class="header__logo" href="${liga(p, "home")}" aria-label="${esc(T.aria.inicial(site.nome))}">
      <img src="${r}assets/img/logo.png" alt="${esc(site.nome)}" width="1024" height="358">
    </a>

    <ul class="nav">
      <li><a href="${liga(p, "home")}"${activo("home")}>${esc(T.nav.home)}</a></li>
      <li><a href="${liga(p, "sobre")}"${activo("sobre")}>${esc(T.nav.sobre)}</a></li>
      <li class="nav__parent">
        <a href="${liga(p, "servicos")}"${activo("servicos")}>${esc(T.nav.servicos)} <span class="nav__caret">${CARET}</span></a>
        <ul class="nav__sub">
          ${submenu}
        </ul>
      </li>
      <li><a href="${liga(p, "portfolio")}"${activo("portfolio")}>${esc(T.nav.portfolio)}</a></li>
      <li><a href="${liga(p, "contacto")}"${activo("contacto")}>${esc(T.nav.contacto)}</a></li>
    </ul>

    <a class="btn btn-primary header__cta" href="${liga(p, "contacto")}">${esc(T.botoes.cotacao)}</a>

    <button class="burger" type="button" aria-expanded="false" aria-controls="drawer" aria-label="${esc(T.nav.abrirMenu)}">
      <span></span>
    </button>
  </div>
</header>

<div class="overlay"></div>

<div class="drawer" id="drawer">
  <div class="drawer__head">
    <img src="${r}assets/img/logo.png" alt="${esc(site.nome)}" width="1024" height="358">
    <button class="drawer__close" type="button" aria-label="${esc(T.nav.fecharMenu)}">${FECHAR}</button>
  </div>
  <nav aria-label="${esc(T.nav.menuPrincipal)}">
    <ul>
      <li><a href="${liga(p, "home")}"${activo("home")}>${esc(T.nav.home)}</a></li>
      <li><a href="${liga(p, "sobre")}"${activo("sobre")}>${esc(T.nav.sobre)}</a></li>
      <li>
        <details${p.dir.startsWith(R.servicos) ? " open" : ""}>
          <summary>${esc(T.nav.servicos)}</summary>
          <ul>
            <li><a href="${liga(p, "servicos")}">${esc(T.nav.todosServicos)}</a></li>
            ${submenu}
          </ul>
        </details>
      </li>
      <li><a href="${liga(p, "portfolio")}"${activo("portfolio")}>${esc(T.nav.portfolio)}</a></li>
      <li><a href="${liga(p, "contacto")}"${activo("contacto")}>${esc(T.nav.contacto)}</a></li>
    </ul>
  </nav>
  ${idiomas(p, "langs langs--drawer")}
  <a class="btn btn-primary btn-block" href="${liga(p, "contacto")}">${esc(T.botoes.cotacao)}</a>
</div>

<main id="conteudo">`;
  }

  /* --- Rodapé ----------------------------------------------------------- */
  function footer(p) {
    const r = rel(p.dir);
    const servicosLinks = D.servicos
      .slice(0, 5)
      .map(
        (s) =>
          `<li><a href="${liga(p, `servico:${chaveDe(s)}`)}">${esc(s.nav)}</a></li>`,
      )
      .join("\n          ");
    const landersLinks = D.landers
      .map(
        (l) =>
          `<li><a href="${liga(p, `sector:${chaveDe(l)}`)}">${esc(l.nav)}</a></li>`,
      )
      .join("\n          ");
    const legaisLinks = D.legais
      .map(
        (l) =>
          `<li><a href="${liga(p, `legal:${chaveDe(l)}`)}">${esc(l.titulo)}</a></li>`,
      )
      .join("\n        ");

    return `
</main>

<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <!-- O logótipo tem o «agência» em azul escuro, que não se lê sobre o
           navy do rodapé. Sem variante branca no repositório, fica sobre um
           chip claro — ver a checklist do README. -->
      <div class="footer__brand">
        <img src="${r}assets/img/logo.png" alt="${esc(site.nome)}" width="1024" height="358">
        <p>${esc(site.descricao)}</p>
        <div class="footer__social">
          <a href="${site.instagram}" aria-label="${esc(T.aria.instagram(site.nome))}" target="_blank" rel="noopener">${ico("instagram")}</a>
          <a href="https://api.whatsapp.com/send?phone=${site.whatsapp}" aria-label="${esc(T.aria.whatsapp(site.nome))}" target="_blank" rel="noopener">${ico("whatsapp")}</a>
        </div>
      </div>

      <div>
        <h2>${esc(T.rodape.contactos)}</h2>
        <ul class="footer__contacts">
          <li>${ico("map-marker-alt")}<span>${esc(site.morada)}, ${esc(site.cidade)}</span></li>
          <li>${ico("envelope")}<a href="mailto:${site.email}">${esc(site.email)}</a></li>
          <li>${ico("phone-alt")}<a href="tel:${site.telefoneHref}">${esc(site.telefone)}</a></li>
          <li>${ico("phone-square-alt")}<span>${esc(site.telefoneAlt)}</span></li>
        </ul>
      </div>

      <div>
        <h2>${esc(T.rodape.informacoes)}</h2>
        <ul>
          <li><a href="${liga(p, "sobre")}">${esc(T.nav.sobre)}</a></li>
          <li><a href="${liga(p, "servicos")}">${esc(T.nav.servicos)}</a></li>
          <li><a href="${liga(p, "portfolio")}">${esc(T.nav.portfolio)}</a></li>
          <li><a href="${liga(p, "contacto")}">${esc(T.nav.contacto)}</a></li>
          <li><a href="${site.url}/blog/">${esc(T.rodape.blog)}</a></li>
        </ul>
      </div>

      <div>
        <h2>${esc(T.rodape.servicos)}</h2>
        <ul>
          ${servicosLinks}
        </ul>
      </div>

      <div>
        <h2>${esc(T.rodape.websites)}</h2>
        <ul>
          ${landersLinks}
        </ul>
      </div>
    </div>

    <div class="footer__bottom">
      <!-- O original mostrava «© 2022» em todas as páginas. O ano é escrito
           pelo main.js; o valor aqui é só o que se vê sem JavaScript. -->
      <p>© <span data-ano>2026</span> ${esc(site.nome)}. ${esc(T.rodape.direitos)} ${esc(site.grupo)}.</p>
      <ul>
        ${legaisLinks}
      </ul>
    </div>
  </div>
</footer>

<a class="wa" href="https://api.whatsapp.com/send?phone=${site.whatsapp}&text=${encodeURIComponent(T.waMensagem)}" target="_blank" rel="noopener" aria-label="${esc(T.aria.falarWhatsapp)}">${ico("whatsapp")}</a>
<button class="to-top" type="button" aria-label="${esc(T.aria.voltarTopo)}">${SUBIR}</button>

<script src="${r}assets/js/main.js" defer></script>
</body>
</html>`;
  }

  /* --- Blocos reutilizáveis --------------------------------------------- */

  /** Cabeçalho das páginas internas: migalhas, eyebrow, H1 e chamada. */
  function pageHead(p, { h1, eyebrow, intro, crumbs, acoes = true }) {
    const migalhas = crumbs
      ? `<ul class="crumbs">${crumbs
          .map((c) =>
            c.chave !== undefined
              ? `<li><a href="${liga(p, c.chave)}">${esc(c.txt)}</a></li>`
              : `<li>${esc(c.txt)}</li>`,
          )
          .join("")}</ul>`
      : "";
    return `
<section class="page-head">
  <div class="container">
    ${migalhas}
    ${eyebrow ? `<span class="eyebrow eyebrow--light">${esc(eyebrow)}</span>` : ""}
    <h1>${esc(h1)}</h1>
    ${intro ? `<p class="lead">${esc(intro)}</p>` : ""}
    ${
      acoes
        ? `<div class="hero-actions">
      <a class="btn btn-primary" href="${liga(p, "contacto")}">${esc(T.botoes.cotacao)}</a>
      <a class="btn btn-ghost-light" href="${liga(p, "servicos")}">${esc(T.botoes.verServicos)}</a>
    </div>`
        : ""
    }
  </div>
</section>`;
  }

  /** Faixa de meios de pagamento aceites, logo abaixo do hero. */
  function paystrip() {
    return `
<div class="paystrip">
  <div class="container">
    <span class="paystrip__label">${esc(T.paystrip)}</span>
    <ul>${D.pagamentos.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
  </div>
</div>`;
  }

  /** Os quatro números da agência, em cartões com contador animado. */
  function blocoEstatisticas(fundo = "section section--mist") {
    return `
<section class="${fundo}">
  <div class="container">
    <div class="stats reveal">
      ${D.estatisticas
        .map(
          (e) => `<div class="stat">
        <div class="stat__value" data-count="${e.valor}" data-suffix="${e.sufixo}">0${e.sufixo}</div>
        <span class="stat__label">${esc(e.rotulo)}</span>
      </div>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
  }

  function blocoServicos(p, { eyebrow, titulo, intro, excluir, soDestaque, fundo = "section" }) {
    let itens = D.servicos.filter((s) => s.slug !== excluir);
    if (soDestaque) itens = itens.filter((s) => s.destaque);
    return `
<section class="${fundo}" id="servicos">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">${esc(eyebrow)}</span>
      <h2>${esc(titulo)}</h2>
      ${intro ? `<p>${esc(intro)}</p>` : ""}
    </div>
    <div class="grid grid-3 reveal">
      ${itens
        .map(
          (s) => `<a class="card" href="${liga(p, `servico:${chaveDe(s)}`)}">
        <span class="card__icon ${s.cor}">${ico(s.icone)}</span>
        <h3>${esc(s.titulo)}</h3>
        <p>${esc(s.curto)}</p>
        <span class="link-arrow">${esc(T.botoes.saberMais)} ${SETA}</span>
      </a>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
  }

  function blocoProcesso(fundo = "section section--lav") {
    return `
<section class="${fundo}">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">${esc(T.processo.eyebrow)}</span>
      <h2>${esc(T.processo.titulo)}</h2>
      <p>${esc(T.processo.intro)}</p>
    </div>
    <div class="steps reveal">
      ${D.processo
        .map(
          ([t, d], i) => `<div class="step">
        <div class="step__num">${i + 1}</div>
        <h4>${esc(t)}</h4>
        <p>${esc(d)}</p>
      </div>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
  }

  function blocoLanders(p, actual, fundo = "section") {
    const itens = D.landers.filter((l) => l.slug !== actual);
    return `
<section class="${fundo}">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">${esc(T.sectores.eyebrow)}</span>
      <h2>${esc(T.sectores.titulo)}</h2>
      <p>${esc(T.sectores.intro)}</p>
    </div>
    <div class="grid grid-3 reveal">
      ${itens
        .map(
          (l) => `<a class="card" href="${liga(p, `sector:${chaveDe(l)}`)}">
        <h3>${esc(l.nav)}</h3>
        <p>${esc(l.curto)}</p>
        <span class="link-arrow">${esc(T.botoes.saberMais)} ${SETA}</span>
      </a>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
  }

  /** Lista de sectores/áreas em duas colunas, com visto. */
  function blocoLista(titulo, intro, itens, fundo = "section") {
    if (!itens || !itens.length) return "";
    return `
<section class="${fundo}">
  <div class="container">
    <div class="section-head">
      ${titulo ? `<h2>${esc(titulo)}</h2>` : ""}
      ${intro ? `<p>${esc(intro)}</p>` : ""}
    </div>
    <ul class="checklist checklist--2 reveal">
      ${itens
        .map((i) => `<li>${ico("check-circle")}<span>${esc(i)}</span></li>`)
        .join("\n      ")}
    </ul>
  </div>
</section>`;
  }

  /** Benefícios em cartões numerados. */
  function blocoBeneficios(titulo, intro, itens, fundo = "section section--mist") {
    if (!itens || !itens.length) return "";
    const cols = itens.length % 3 === 0 || itens.length > 4 ? "grid-3" : "grid-2";
    return `
<section class="${fundo}">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">${esc(T.beneficios.eyebrow)}</span>
      <h2>${esc(titulo || T.beneficios.tituloPadrao)}</h2>
      ${intro ? `<p>${esc(intro)}</p>` : ""}
    </div>
    <div class="grid ${cols} reveal">
      ${itens
        .map(
          ([t, d], i) => `<div class="feature">
        <span class="feature__num">${String(i + 1).padStart(2, "0")}</span>
        <h3>${esc(t)}</h3>
        <p>${esc(d)}</p>
      </div>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
  }

  function blocoPrecos(p, precos, fundo = "section") {
    if (!precos) return "";
    const meios = D.pagamentos.slice(0, -1).join(", ");
    const ultimo = D.pagamentos[D.pagamentos.length - 1].toLowerCase();
    return `
<section class="${fundo}">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">${esc(T.precos.eyebrow)}</span>
      <h2>${esc(precos.titulo)}</h2>
      <p>${esc(precos.intro)}</p>
    </div>
    <div class="plans reveal">
      ${precos.planos
        .map(
          (pl) => `<div class="plan${pl.destaque ? " plan--featured" : ""}">
        <h3>${esc(pl.nome)}</h3>
        <div class="plan__price">${esc(pl.preco)}</div>
        <span class="plan__period">${esc(pl.periodo)}</span>
        <ul>
          ${pl.itens.map((i) => `<li>${ico("check")}<span>${esc(i)}</span></li>`).join("\n          ")}
        </ul>
        <a class="btn ${pl.destaque ? "btn-primary" : "btn-ghost"} btn-block" href="${liga(p, "contacto")}">${esc(T.botoes.contactarAgora)}</a>
      </div>`,
        )
        .join("\n      ")}
    </div>
    <p class="form-note" style="text-align:center;margin-top:1.5rem">${esc(T.precos.nota(meios, ultimo))}</p>
  </div>
</section>`;
  }

  function blocoFaq(itens, titulo = T.faq.tituloPadrao, fundo = "section section--mist") {
    if (!itens || !itens.length) return "";
    return `
<section class="${fundo}">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">${esc(T.faq.eyebrow)}</span>
      <h2>${esc(titulo)}</h2>
    </div>
    <div class="faq reveal">
      ${itens
        .map(
          ([q, a]) => `<details>
        <summary>${esc(q)}</summary>
        <div class="faq__body">${esc(a)}</div>
      </details>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
  }

  function blocoCta(p, titulo = T.cta.tituloPadrao, texto = T.cta.textoPadrao) {
    return `
<section class="section">
  <div class="container">
    <div class="cta reveal">
      <div class="cta__inner">
        <div>
          <span class="eyebrow eyebrow--light">${esc(T.cta.eyebrow)}</span>
          <h2>${esc(titulo)}</h2>
          ${texto ? `<p>${esc(texto)}</p>` : ""}
        </div>
        <div class="cta__actions">
          <a class="btn btn-primary btn-lg" href="${liga(p, "contacto")}">${esc(T.botoes.contacto)}</a>
          <a class="btn btn-ghost-light btn-lg" href="https://api.whatsapp.com/send?phone=${site.whatsapp}" target="_blank" rel="noopener">${esc(T.botoes.whatsapp)}</a>
        </div>
      </div>
    </div>
  </div>
</section>`;
  }

  function blocoParceiros(p, fundo = "section") {
    const r = rel(p.dir);
    return `
<section class="${fundo}">
  <div class="container">
    <div class="partners reveal">
      <h2>${esc(T.parceiros.titulo)}</h2>
      <p>${esc(T.parceiros.intro)}</p>
      <ul>
        ${D.parceiros
          .map(
            (x) =>
              `<li><img src="${r}assets/img/${x.img}" alt="${esc(x.nome)}" height="44" loading="lazy"></li>`,
          )
          .join("\n        ")}
      </ul>
    </div>
  </div>
</section>`;
  }

  function blocoArtigos(p, fundo = "section section--mist") {
    const r = rel(p.dir);
    return `
<section class="${fundo}">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">${esc(T.artigos.eyebrow)}</span>
      <h2>${T.artigos.titulo}</h2>
      <p>${esc(T.artigos.intro)}</p>
    </div>
    <div class="posts reveal">
      ${D.artigos
        .map(
          (a) => `<a class="post" href="${a.url}">
        <img src="${r}assets/img/${a.img}" alt="" width="600" height="375" loading="lazy">
        <div class="post__body">
          <time datetime="${a.data}">${esc(a.dataLegivel)}</time>
          <h3>${esc(a.titulo)}</h3>
          <span class="link-arrow">${esc(T.botoes.lerArtigo)} ${SETA}</span>
        </div>
      </a>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
  }

  /** Artigo do blog que responde à dúvida daquele serviço. */
  function artigoDoServico(slug) {
    const a = D.artigosPorServico[slug];
    if (!a) return "";
    return `
<section class="section">
  <div class="container">
    <a class="post-inline reveal" href="${a.url}">
      <div>
        <span>${esc(T.artigos.relacionado)}</span>
        <h3>${esc(a.titulo)}</h3>
      </div>
      <span class="link-arrow">${esc(T.botoes.lerArtigo)} ${SETA}</span>
    </a>
  </div>
</section>`;
  }

  /** Barra lateral das páginas de serviço: os outros serviços e um CTA. */
  function sidebar(p, chaveActual) {
    return `
<aside class="sidebar">
  <div class="sidebar__box">
    <h3>${esc(T.sidebar.titulo)}</h3>
    <ul>
      ${D.servicos
        .map(
          (s) =>
            `<li><a href="${liga(p, `servico:${chaveDe(s)}`)}"${chaveDe(s) === chaveActual ? ' aria-current="page"' : ""}>${esc(s.nav)}</a></li>`,
        )
        .join("\n      ")}
    </ul>
  </div>
  <div class="sidebar__box sidebar__cta">
    <h3>${esc(T.sidebar.ctaTitulo)}</h3>
    <p>${esc(T.sidebar.ctaTexto)}</p>
    <a class="btn btn-primary btn-block" href="${liga(p, "contacto")}">${esc(T.botoes.cotacao)}</a>
  </div>
</aside>`;
  }

  /* --- JSON-LD ---------------------------------------------------------- */
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.nome,
    description: site.descricao,
    url: site.url,
    email: site.email,
    telephone: site.telefone,
    image: `${site.url}/assets/img/icone.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.morada,
      addressLocality: site.cidade,
      addressCountry: "MZ",
    },
    areaServed: { "@type": "Country", name: site.pais },
    sameAs: [site.instagram],
  };

  const faqLd = (itens) => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: itens.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  });

  const servicoLd = (s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.h1,
    description: s.metaDesc,
    serviceType: s.titulo,
    provider: { "@type": "Organization", name: site.nome, url: site.url },
    areaServed: { "@type": "Country", name: site.pais },
  });

  /* --- Páginas ---------------------------------------------------------- */
  const paginas = [];
  const crumbHome = { txt: T.nav.home, chave: "home" };

  /* Home ----------------------------------------------------------------- */
  {
    const p = {
      chave: "home",
      dir: R.home,
      metaTitulo: T.home.metaTitulo,
      metaDesc: T.home.metaDesc,
      jsonLd: [orgLd, faqLd(D.faqInicial)],
    };
    const r = rel(p.dir);

    const destaques = D.servicos.filter((s) => s.destaque);

    const html = `${head(p)}${header(p)}

<section class="hero">
  <div class="container">
    <div class="hero-grid">
      <div>
        <span class="badge"><span class="dot"></span>${esc(T.home.badge)}</span>
        <h1>${esc(T.home.h1[0])}<em>${esc(T.home.h1[1])}</em>${esc(T.home.h1[2])}</h1>
        <p class="hero-sub">${esc(T.home.sub)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="${liga(p, "contacto")}">${esc(T.botoes.contacto)}</a>
          <a class="btn btn-ghost-light btn-lg" href="${liga(p, "servicos")}">${esc(T.botoes.verServicos)}</a>
        </div>
      </div>

      <div class="hero-card">
        <div class="hero-card__head">
          <span>${esc(T.home.cartaoTitulo)}</span>
          <span class="status-pill"><i></i>${esc(T.home.cartaoEstado)}</span>
        </div>
        <ul>
          ${destaques
            .map((s) => `<li>${ico(s.icone)}<span>${esc(s.titulo)}</span></li>`)
            .join("\n          ")}
        </ul>
      </div>
    </div>
  </div>
</section>
${paystrip()}
${blocoEstatisticas()}

<section class="section">
  <div class="container">
    <div class="about-grid">
      <div class="about-media reveal">
        <img src="${r}assets/img/sobre.jpg" alt="${esc(T.home.sobreAlt)}" width="800" height="600" loading="lazy">
        <div class="about-media__badge">
          <strong>${esc(T.home.sobreBadgeValor)}</strong>
          <span>${esc(T.home.sobreBadgeTexto)}</span>
        </div>
      </div>
      <div class="reveal">
        <span class="eyebrow">${esc(T.home.sobreEyebrow)}</span>
        <h2>${esc(T.home.sobreTitulo)}</h2>
        <div class="prose">
          ${T.home.sobreParagrafos.map((t) => `<p>${esc(t)}</p>`).join("\n          ")}
        </div>
        <ul class="checklist">
          ${T.home.sobreChecklist
            .map((i) => `<li>${ico("check-circle")}<span>${esc(i)}</span></li>`)
            .join("\n          ")}
        </ul>
        <a class="btn btn-ghost" href="${liga(p, "sobre")}">${esc(T.botoes.verMais)}</a>
      </div>
    </div>
  </div>
</section>

${blocoServicos(p, {
  eyebrow: T.home.servicosEyebrow,
  titulo: T.home.servicosTitulo,
  soDestaque: true,
  fundo: "section section--mist",
  intro: T.home.servicosIntro,
})}
${blocoProcesso()}
${blocoParceiros(p)}
${blocoArtigos(p)}
${blocoFaq(D.faqInicial, T.home.faqTitulo, "section")}
${blocoCta(p)}
${footer(p)}`;

    paginas.push({ dir: p.dir, html });
  }

  /* Sobre Nós ------------------------------------------------------------ */
  {
    const p = {
      chave: "sobre",
      dir: R.sobre,
      metaTitulo: T.sobre.metaTitulo,
      metaDesc: T.sobre.metaDesc,
      jsonLd: orgLd,
    };
    const r = rel(p.dir);

    const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: T.sobre.h1,
  eyebrow: T.sobre.eyebrow,
  intro: T.sobre.intro,
  crumbs: [crumbHome, { txt: T.nav.sobre }],
})}
${blocoEstatisticas()}

<section class="section">
  <div class="container">
    <div class="about-grid">
      <div class="about-media reveal">
        <img src="${r}assets/img/sobre.jpg" alt="${esc(T.sobre.imagemAlt)}" width="800" height="600" loading="lazy">
      </div>
      <div class="reveal">
        <span class="eyebrow">${esc(T.sobre.ideiasEyebrow)}</span>
        <h2>${esc(T.sobre.ideiasTitulo)}</h2>
        <div class="prose">
          ${T.sobre.ideiasParagrafos.map((t) => `<p>${esc(t)}</p>`).join("\n          ")}
        </div>
      </div>
    </div>
  </div>
</section>

${blocoBeneficios(T.sobre.valoresTitulo, T.sobre.valoresIntro, T.sobre.valores)}

<section class="section">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">${esc(T.sobre.equipaEyebrow)}</span>
      <h2>${esc(T.sobre.equipaTitulo)}</h2>
      <p>${esc(T.sobre.equipaIntro)}</p>
    </div>
    <div class="people reveal">
      ${D.equipa
        .map((m) => {
          const iniciais = m.nome
            .split(" ")
            .filter((w) => w.length > 2)
            .slice(0, 2)
            .map((w) => w[0])
            .join("");
          return `<div class="person">
        <span class="person__avatar" aria-hidden="true">${esc(iniciais)}</span>
        <h3>${esc(m.nome)}</h3>
        <span class="person__role">${esc(m.cargo)}</span>
        ${m.linkedin ? `<a class="link-arrow" href="${m.linkedin}" target="_blank" rel="noopener">LinkedIn ${SETA}</a>` : ""}
      </div>`;
        })
        .join("\n      ")}
    </div>
  </div>
</section>

${blocoServicos(p, {
  eyebrow: T.sobre.servicosEyebrow,
  titulo: T.sobre.servicosTitulo,
  intro: T.sobre.servicosIntro,
  fundo: "section section--mist",
})}
${blocoCta(p)}
${footer(p)}`;

    paginas.push({ dir: p.dir, html });
  }

  /* Serviços (hub) ------------------------------------------------------- */
  {
    const p = {
      chave: "servicos",
      dir: R.servicos,
      metaTitulo: T.servicosHub.metaTitulo,
      metaDesc: T.servicosHub.metaDesc,
      jsonLd: orgLd,
    };

    const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: T.servicosHub.h1,
  eyebrow: T.servicosHub.eyebrow,
  intro: T.servicosHub.intro,
  crumbs: [crumbHome, { txt: T.nav.servicos }],
})}
${blocoServicos(p, {
  eyebrow: T.servicosHub.blocoEyebrow,
  titulo: T.servicosHub.blocoTitulo,
  intro: T.servicosHub.blocoIntro,
})}
${blocoProcesso()}
${blocoLanders(p, null)}
${blocoCta(p)}
${footer(p)}`;

    paginas.push({ dir: p.dir, html });
  }

  /* Páginas de serviço --------------------------------------------------- */
  D.servicos.forEach((s) => {
    const p = {
      chave: `servico:${chaveDe(s)}`,
      dir: R[`servico:${chaveDe(s)}`],
      metaTitulo: s.metaTitulo,
      metaDesc: s.metaDesc,
      jsonLd: [servicoLd(s), faqLd(s.faq)],
    };

    const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: s.h1,
  eyebrow: s.subtitulo,
  intro: s.curto,
  crumbs: [
    crumbHome,
    { txt: T.nav.servicos, chave: "servicos" },
    { txt: s.titulo },
  ],
})}

<section class="section">
  <div class="container">
    <div class="service-grid">
      <div>
        <div class="prose reveal">
          <span class="eyebrow">${esc(T.visaoGeral)}</span>
          <h2>${esc(s.subtitulo)}</h2>
          ${s.intro.map((t) => `<p>${esc(t)}</p>`).join("\n          ")}
          <h2>${esc(s.porqueTitulo)}</h2>
          ${s.porque.map((t) => `<p>${esc(t)}</p>`).join("\n          ")}
        </div>
        <div class="hero-actions" style="margin-top:2rem">
          <a class="btn btn-primary" href="${liga(p, "contacto")}">${esc(T.botoes.solicitarCotacao)}</a>
          <a class="btn btn-ghost" href="https://api.whatsapp.com/send?phone=${site.whatsapp}" target="_blank" rel="noopener">${esc(T.botoes.falarWhatsapp)}</a>
        </div>
      </div>
      ${sidebar(p, chaveDe(s))}
    </div>
  </div>
</section>

${blocoLista(s.listaTitulo || "", s.listaIntro || "", s.lista, "section section--mist")}
${blocoBeneficios(s.beneficiosTitulo || "", s.beneficiosIntro || "", s.beneficios)}
${blocoPrecos(p, s.precos)}
${s.mostrarProcesso ? blocoProcesso() : ""}
${s.mostrarLanders ? blocoLanders(p, null) : ""}
${artigoDoServico(s.slug)}
${blocoFaq(s.faq)}
${blocoCta(p)}
${footer(p)}`;

    paginas.push({ dir: p.dir, html });
  });

  /* Páginas por sector --------------------------------------------------- */
  D.landers.forEach((l) => {
    const p = {
      chave: `sector:${chaveDe(l)}`,
      dir: R[`sector:${chaveDe(l)}`],
      metaTitulo: l.metaTitulo,
      metaDesc: l.metaDesc,
      jsonLd: [
        servicoLd({ h1: l.h1, metaDesc: l.metaDesc, titulo: l.nav }),
        faqLd(l.faq),
      ],
    };
    const websites = D.servicos.find(
      (s) => chaveDe(s) === "criacao-de-websites-mocambique",
    );

    const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: l.h1,
  eyebrow: l.kicker,
  intro: l.curto,
  crumbs: [
    crumbHome,
    { txt: T.nav.servicos, chave: "servicos" },
    {
      txt: T.rodape.websites,
      chave: "servico:criacao-de-websites-mocambique",
    },
    { txt: l.nav },
  ],
})}

<section class="section">
  <div class="container">
    <div class="service-grid">
      <div>
        <div class="prose reveal">
          ${l.intro.map((t) => `<p>${esc(t)}</p>`).join("\n          ")}
          <h2>${esc(l.porqueTitulo)}</h2>
          ${l.porque.map((t) => `<p>${esc(t)}</p>`).join("\n          ")}
        </div>
        <div class="hero-actions" style="margin-top:2rem">
          <a class="btn btn-primary" href="${liga(p, "contacto")}">${esc(T.botoes.solicitarCotacao)}</a>
          <a class="btn btn-ghost" href="https://api.whatsapp.com/send?phone=${site.whatsapp}" target="_blank" rel="noopener">${esc(T.botoes.falarWhatsapp)}</a>
        </div>
      </div>
      ${sidebar(p, chaveDe(websites))}
    </div>
  </div>
</section>

${l.beneficios ? blocoBeneficios(T.beneficios.porqueConnosco, "", l.beneficios) : ""}
${blocoLista(l.listaTitulo, "", l.lista, "section")}
${blocoProcesso()}
${blocoLanders(p, l.slug, "section section--mist")}
${blocoFaq(l.faq, T.faq.tituloPadrao, "section")}
${blocoCta(p)}
${footer(p)}`;

    paginas.push({ dir: p.dir, html });
  });

  /* Portfólio ------------------------------------------------------------ */
  {
    const p = {
      chave: "portfolio",
      dir: R.portfolio,
      metaTitulo: T.portfolio.metaTitulo,
      metaDesc: T.portfolio.metaDesc,
      jsonLd: orgLd,
    };

    const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: T.portfolio.h1,
  eyebrow: T.portfolio.eyebrow,
  intro: T.portfolio.intro,
  crumbs: [crumbHome, { txt: T.nav.portfolio }],
})}

<section class="section">
  <div class="container">
    <!-- Este aviso é para quem publica o site, e deve sair daqui assim que
         os projectos reais entrarem. Ver o array "portfolio" em data.js. -->
    <p class="notice">
      ${ico("exclamation-triangle")}
      <span>${T.portfolio.aviso}</span>
    </p>

    <div class="works reveal">
      ${D.portfolio
        .map(
          (w) => `<article class="work">
        <div class="work__thumb">${esc(T.portfolio.imagemPorColocar)}</div>
        <div class="work__body">
          <span class="work__tag">${esc(w.categoria)}</span>
          <h3>${esc(w.titulo)}</h3>
        </div>
      </article>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>

${blocoCta(p, T.cta.tituloPadrao, T.portfolio.ctaTexto)}
${footer(p)}`;

    paginas.push({ dir: p.dir, html });
  }

  /* Contacto ------------------------------------------------------------- */
  {
    const p = {
      chave: "contacto",
      dir: R.contacto,
      metaTitulo: T.contacto.metaTitulo,
      metaDesc: T.contacto.metaDesc,
      jsonLd: orgLd,
    };
    const F = T.contacto.form;

    const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: T.contacto.h1,
  eyebrow: T.contacto.eyebrow,
  intro: T.contacto.intro,
  crumbs: [crumbHome, { txt: T.nav.contacto }],
  acoes: false,
})}

<section class="section">
  <div class="container">
    <div class="contact-grid">
      <div class="reveal">
        <span class="eyebrow">${esc(T.contacto.conversaEyebrow)}</span>
        <h2>${esc(T.contacto.conversaTitulo)}</h2>
        <div class="prose">
          <p>${esc(T.contacto.conversaTexto)}</p>
        </div>

        <div class="contact-card" style="margin-top:2rem">
          <ul>
            <li><span>${ico("envelope")}</span><span><strong>${esc(T.contacto.cartao.email)}</strong><a href="mailto:${site.email}">${esc(site.email)}</a></span></li>
            <li><span>${ico("phone-alt")}</span><span><strong>${esc(T.contacto.cartao.telefone)}</strong><a href="tel:${site.telefoneHref}">${esc(site.telefone)}</a> · ${esc(site.telefoneAlt)}</span></li>
            <li><span>${ico("map-marker-alt")}</span><span><strong>${esc(T.contacto.cartao.escritorio)}</strong>${esc(site.morada)}, ${esc(site.cidade)}</span></li>
            <li><span>${RELOGIO}</span><span><strong>${esc(T.contacto.cartao.horario)}</strong>${esc(T.horario)}</span></li>
          </ul>
        </div>
      </div>

      <div class="reveal">
        <form class="form" id="form-contacto" data-wa="${site.whatsapp}" novalidate>
          <div class="form-row">
            <div class="field">
              <label for="f-nome">${esc(F.nome)}</label>
              <input id="f-nome" type="text" name="nome" required autocomplete="name" placeholder="${esc(F.nomePh)}">
            </div>
            <div class="field">
              <label for="f-empresa">${esc(F.empresa)}</label>
              <input id="f-empresa" type="text" name="empresa" autocomplete="organization" placeholder="${esc(F.empresaPh)}">
            </div>
          </div>
          <div class="form-row">
            <div class="field">
              <label for="f-email">${esc(F.email)}</label>
              <input id="f-email" type="email" name="email" required autocomplete="email" placeholder="${esc(F.emailPh)}">
            </div>
            <div class="field">
              <label for="f-telefone">${esc(F.telefone)}</label>
              <input id="f-telefone" type="tel" name="telefone" autocomplete="tel" placeholder="${esc(F.telefonePh)}">
            </div>
          </div>
          <div class="field">
            <label for="f-servico">${esc(F.servico)}</label>
            <select id="f-servico" name="servico">
              <option value="">${esc(F.seleccionar)}</option>
              ${D.servicos.map((s) => `<option>${esc(s.titulo)}</option>`).join("\n              ")}
              <option>${esc(F.outro)}</option>
            </select>
          </div>
          <div class="field">
            <label for="f-mensagem">${esc(F.mensagem)}</label>
            <textarea id="f-mensagem" name="mensagem" required rows="5" placeholder="${esc(F.mensagemPh)}"></textarea>
          </div>
          <button class="btn btn-primary btn-lg" type="submit">${esc(F.enviar)}</button>
          <p class="form-note" id="form-nota" aria-live="polite">${esc(F.nota)}</p>
        </form>
      </div>
    </div>
  </div>
</section>

${blocoFaq(D.faqInicial.slice(0, 6), T.faq.tituloPadrao)}
${footer(p)}`;

    paginas.push({ dir: p.dir, html });
  }

  /* Páginas legais ------------------------------------------------------- */
  D.legais.forEach((l) => {
    const p = {
      chave: `legal:${chaveDe(l)}`,
      dir: R[`legal:${chaveDe(l)}`],
      metaTitulo: T.legalMetaTitulo(l.titulo, site.nome),
      metaDesc: l.metaDesc,
    };

    const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: l.titulo,
  crumbs: [crumbHome, { txt: l.titulo }],
  acoes: false,
})}

<section class="section">
  <div class="container">
    <div class="prose" style="margin-inline:auto">
      ${l.seccoes
        .map(
          ([t, d], i) =>
            `<h2>${i + 1}. ${esc(t)}</h2>\n      <p>${esc(d)}</p>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>

${footer(p)}`;

    paginas.push({ dir: p.dir, html });
  });

  return paginas;
}

/* --- Escrita ------------------------------------------------------------ */
const todas = [];
IDIOMAS.forEach((L, i) => {
  const paginas = gerar(i);
  console.log(`\n${L.textos.rotulo} (${L.textos.codigo}):`);
  paginas.forEach((pg) => {
    const destino = path.join(RAIZ, pg.dir);
    fs.mkdirSync(destino, { recursive: true });
    // Limpa linhas em branco a mais deixadas pelos blocos condicionais
    const html = pg.html.replace(/\n{3,}/g, "\n\n");
    fs.writeFileSync(path.join(destino, "index.html"), html, "utf8");
    console.log(`  ${pg.dir === "" ? "/" : "/" + pg.dir + "/"}`);
  });
  todas.push(...paginas);
});

/* --- robots.txt e sitemap.xml ------------------------------------------
   Um sitemap só, com as páginas das duas línguas. Cada <url> declara as
   suas alternativas, para o Google servir a versão certa a cada visitante. */
const { site } = IDIOMAS[0].dados;

const entradas = IDIOMAS.flatMap((L, i) =>
  Object.keys(ROTAS[i]).map((chave) => ({
    chave,
    loc: `${site.url}/${ROTAS[i][chave] ? ROTAS[i][chave] + "/" : ""}`,
  })),
);

const alternativasDe = (chave) =>
  IDIOMAS.map(
    (L, i) =>
      `    <xhtml:link rel="alternate" hreflang="${L.textos.hreflang}" href="${site.url}/${ROTAS[i][chave] ? ROTAS[i][chave] + "/" : ""}"/>`,
  ).join("\n");

fs.writeFileSync(
  path.join(RAIZ, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entradas
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
${alternativasDe(e.chave)}
  </url>`,
  )
  .join("\n")}
</urlset>
`,
  "utf8",
);
fs.writeFileSync(
  path.join(RAIZ, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
  "utf8",
);

console.log(
  `\n${todas.length} páginas geradas em ${IDIOMAS.length} idiomas, mais sitemap.xml e robots.txt.`,
);
