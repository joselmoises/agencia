/* =========================================================================
   Agência360 — gerador do site estático.
   Corre com:  node build/build.js
   Lê o conteúdo de data.js e escreve o HTML na raiz do projecto.

   Porquê um gerador e não 22 ficheiros escritos à mão: o cabeçalho, o
   rodapé e o menu são iguais em todas as páginas. Mudar um contacto
   passaria a ser mudá-lo em 22 sítios — e mais tarde ou mais cedo um
   deles ficava para trás.

   A apresentação segue o padrão de UI do projecto irmão `interdata-html`:
   as mesmas grelhas, a mesma escala tipográfica e o mesmo vocabulário de
   componentes (.eyebrow, .section, .card, .feature, .stat, .step, .faq,
   .cta). As cores e os tipos de letra continuam a ser os da Agência360.
   ========================================================================= */

const fs = require("fs");
const path = require("path");
const D = require("./data");

const RAIZ = path.join(__dirname, "..");
const { site } = D;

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

/* --- Cabeça ------------------------------------------------------------- */
function head(p) {
  const r = rel(p.dir);
  const canonical = `${site.url}/${p.dir ? p.dir + "/" : ""}`;
  return `<!doctype html>
<html lang="pt-MZ">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.metaTitulo)}</title>
<meta name="description" content="${esc(p.metaDesc)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#182951">

<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.nome)}">
<meta property="og:locale" content="pt_MZ">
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
<a class="skip" href="#conteudo">Saltar para o conteúdo</a>`;
}

/* --- Barra superior ------------------------------------------------------
   Não existe no original. Põe o telefone e o e-mail acima da dobra, em vez
   de os esconder no rodapé.                                                */
function topbar() {
  return `
<div class="topbar">
  <div class="container">
    <div class="topbar-info">
      <a href="mailto:${site.email}">${ico("envelope")}<span>${esc(site.email)}</span></a>
      <a href="tel:${site.telefoneHref}">${ico("phone-alt")}<span>${esc(site.telefone)}</span></a>
      <span>${ico("map-marker-alt")}${esc(site.morada)}, ${esc(site.cidade)}</span>
      <span>${RELOGIO}Segunda a Sexta, 8h–17h</span>
    </div>
    <div class="topbar-social">
      <a href="${site.instagram}" target="_blank" rel="noopener" aria-label="Instagram da ${esc(site.nome)}">${ico("instagram")}</a>
    </div>
  </div>
</div>`;
}

/* --- Cabeçalho ---------------------------------------------------------- */
function header(p) {
  const r = rel(p.dir);
  const activo = (d) =>
    p.dir === d || (d && p.dir.startsWith(d + "/"))
      ? ' aria-current="page"'
      : "";

  const submenu = D.servicos
    .map(
      (s) =>
        `<li><a href="${r}servicos/${s.slug}/"${activo("servicos/" + s.slug)}>${esc(s.nav)}</a></li>`,
    )
    .join("\n          ");

  return `${topbar()}
<header class="header">
  <div class="container">
    <a class="header__logo" href="${r}" aria-label="${esc(site.nome)} — página inicial">
      <img src="${r}assets/img/logo.png" alt="${esc(site.nome)}" width="1024" height="358">
    </a>

    <ul class="nav">
      <li><a href="${r}"${activo("")}>Home</a></li>
      <li><a href="${r}sobre-nos/"${activo("sobre-nos")}>Sobre Nós</a></li>
      <li class="nav__parent">
        <a href="${r}servicos/"${activo("servicos")}>Serviços <span class="nav__caret">${CARET}</span></a>
        <ul class="nav__sub">
          ${submenu}
        </ul>
      </li>
      <li><a href="${r}portfolio/"${activo("portfolio")}>Portfólio</a></li>
      <li><a href="${r}contacto/"${activo("contacto")}>Contacto</a></li>
    </ul>

    <a class="btn btn-primary header__cta" href="${r}contacto/">Pedir Cotação</a>

    <button class="burger" type="button" aria-expanded="false" aria-controls="drawer" aria-label="Abrir menu">
      <span></span>
    </button>
  </div>
</header>

<div class="overlay"></div>

<div class="drawer" id="drawer">
  <div class="drawer__head">
    <img src="${r}assets/img/logo.png" alt="${esc(site.nome)}" width="1024" height="358">
    <button class="drawer__close" type="button" aria-label="Fechar menu">${FECHAR}</button>
  </div>
  <nav aria-label="Menu principal">
    <ul>
      <li><a href="${r}"${activo("")}>Home</a></li>
      <li><a href="${r}sobre-nos/"${activo("sobre-nos")}>Sobre Nós</a></li>
      <li>
        <details${p.dir.startsWith("servicos") ? " open" : ""}>
          <summary>Serviços</summary>
          <ul>
            <li><a href="${r}servicos/">Todos os serviços</a></li>
            ${submenu}
          </ul>
        </details>
      </li>
      <li><a href="${r}portfolio/"${activo("portfolio")}>Portfólio</a></li>
      <li><a href="${r}contacto/"${activo("contacto")}>Contacto</a></li>
    </ul>
  </nav>
  <a class="btn btn-primary btn-block" href="${r}contacto/">Pedir Cotação</a>
</div>

<main id="conteudo">`;
}

/* --- Rodapé ------------------------------------------------------------- */
function footer(p) {
  const r = rel(p.dir);
  const servicosLinks = D.servicos
    .slice(0, 5)
    .map((s) => `<li><a href="${r}servicos/${s.slug}/">${esc(s.nav)}</a></li>`)
    .join("\n          ");
  const landersLinks = D.landers
    .map(
      (l) =>
        `<li><a href="${r}servicos/criacao-de-websites-mocambique/${l.slug}/">${esc(l.nav)}</a></li>`,
    )
    .join("\n          ");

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
          <a href="${site.instagram}" aria-label="Instagram da ${esc(site.nome)}" target="_blank" rel="noopener">${ico("instagram")}</a>
          <a href="https://api.whatsapp.com/send?phone=${site.whatsapp}" aria-label="WhatsApp da ${esc(site.nome)}" target="_blank" rel="noopener">${ico("whatsapp")}</a>
        </div>
      </div>

      <div>
        <h2>Contactos</h2>
        <ul class="footer__contacts">
          <li>${ico("map-marker-alt")}<span>${esc(site.morada)}, ${esc(site.cidade)}</span></li>
          <li>${ico("envelope")}<a href="mailto:${site.email}">${esc(site.email)}</a></li>
          <li>${ico("phone-alt")}<a href="tel:${site.telefoneHref}">${esc(site.telefone)}</a></li>
          <li>${ico("phone-square-alt")}<span>${esc(site.telefoneAlt)}</span></li>
        </ul>
      </div>

      <div>
        <h2>Informações</h2>
        <ul>
          <li><a href="${r}sobre-nos/">Sobre Nós</a></li>
          <li><a href="${r}servicos/">Serviços</a></li>
          <li><a href="${r}portfolio/">Portfólio</a></li>
          <li><a href="${r}contacto/">Contacto</a></li>
          <li><a href="${site.url}/blog/">Blog</a></li>
        </ul>
      </div>

      <div>
        <h2>Serviços</h2>
        <ul>
          ${servicosLinks}
        </ul>
      </div>

      <div>
        <h2>Criação de Websites</h2>
        <ul>
          ${landersLinks}
        </ul>
      </div>
    </div>

    <div class="footer__bottom">
      <!-- O original mostrava «© 2022» em todas as páginas. O ano é escrito
           pelo main.js; o valor aqui é só o que se vê sem JavaScript. -->
      <p>© <span data-ano>2026</span> ${esc(site.nome)}. Todos os direitos reservados. ${esc(site.grupo)}.</p>
      <ul>
        <li><a href="${r}politicas-de-privacidade/">Políticas de Privacidade</a></li>
        <li><a href="${r}termos-e-condicoes/">Termos e Condições</a></li>
      </ul>
    </div>
  </div>
</footer>

<a class="wa" href="https://api.whatsapp.com/send?phone=${site.whatsapp}&text=${encodeURIComponent("Olá, vim através do vosso website e gostaria de pedir mais informações ou um orçamento.")}" target="_blank" rel="noopener" aria-label="Falar connosco pelo WhatsApp">${ico("whatsapp")}</a>
<button class="to-top" type="button" aria-label="Voltar ao topo">${SUBIR}</button>

<script src="${r}assets/js/main.js" defer></script>
</body>
</html>`;
}

/* --- Blocos reutilizáveis ---------------------------------------------- */

/** Cabeçalho das páginas internas: migalhas, eyebrow, H1 e chamada. */
function pageHead(p, { h1, eyebrow, intro, crumbs, acoes = true }) {
  const r = rel(p.dir);
  const migalhas = crumbs
    ? `<ul class="crumbs">${crumbs
        .map((c) =>
          c.href !== undefined
            ? `<li><a href="${r}${c.href}">${esc(c.txt)}</a></li>`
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
      <a class="btn btn-primary" href="${r}contacto/">Pedir Cotação</a>
      <a class="btn btn-ghost-light" href="${r}servicos/">Ver Serviços</a>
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
    <span class="paystrip__label">Pagamentos aceites</span>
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
  const r = rel(p.dir);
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
          (s) => `<a class="card" href="${r}servicos/${s.slug}/">
        <span class="card__icon ${s.cor}">${ico(s.icone)}</span>
        <h3>${esc(s.titulo)}</h3>
        <p>${esc(s.curto)}</p>
        <span class="link-arrow">Saber mais ${SETA}</span>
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
      <span class="eyebrow">O Nosso Processo</span>
      <h2>Como Trabalhamos</h2>
      <p>Um website bem desenvolvido não é apenas uma presença online — é uma ferramenta de vendas activa. Trabalhamos com estratégia, design e tecnologia para garantir que o seu site transmite credibilidade e converte visitantes em clientes.</p>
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
  const r = rel(p.dir);
  const itens = D.landers.filter((l) => l.slug !== actual);
  return `
<section class="${fundo}">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">Websites Personalizados</span>
      <h2>Explore os Nossos Modelos por Sector</h2>
      <p>Escolha um segmento e descubra exemplos de websites desenvolvidos para diferentes áreas de negócio.</p>
    </div>
    <div class="grid grid-3 reveal">
      ${itens
        .map(
          (l) => `<a class="card" href="${r}servicos/criacao-de-websites-mocambique/${l.slug}/">
        <h3>${esc(l.nav)}</h3>
        <p>${esc(l.curto)}</p>
        <span class="link-arrow">Saber mais ${SETA}</span>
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
      <span class="eyebrow">Vantagens</span>
      <h2>${esc(titulo || "O que está incluído")}</h2>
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
  const r = rel(p.dir);
  return `
<section class="${fundo}">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">Planos</span>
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
        <a class="btn ${pl.destaque ? "btn-primary" : "btn-ghost"} btn-block" href="${r}contacto/">Contactar Agora</a>
      </div>`,
        )
        .join("\n      ")}
    </div>
    <p class="form-note" style="text-align:center;margin-top:1.5rem">Pagamento por ${D.pagamentos.slice(0, -1).join(", ")} ou ${D.pagamentos[D.pagamentos.length - 1].toLowerCase()}.</p>
  </div>
</section>`;
}

function blocoFaq(itens, titulo = "Perguntas Frequentes", fundo = "section section--mist") {
  if (!itens || !itens.length) return "";
  return `
<section class="${fundo}">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">FAQ</span>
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

function blocoCta(p, titulo = "Vamos Trabalhar!", texto = "Conte-nos o que precisa. Respondemos no mesmo dia útil, com uma proposta clara e sem compromisso.") {
  const r = rel(p.dir);
  return `
<section class="section">
  <div class="container">
    <div class="cta reveal">
      <div class="cta__inner">
        <div>
          <span class="eyebrow eyebrow--light">Solicitar Orçamento</span>
          <h2>${esc(titulo)}</h2>
          ${texto ? `<p>${esc(texto)}</p>` : ""}
        </div>
        <div class="cta__actions">
          <a class="btn btn-primary btn-lg" href="${r}contacto/">Entrar em Contacto</a>
          <a class="btn btn-ghost-light btn-lg" href="https://api.whatsapp.com/send?phone=${site.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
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
      <h2>Nossos Parceiros e Plataformas</h2>
      <p>Trabalhamos sobre as plataformas que as suas campanhas e o seu website já usam.</p>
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
      <span class="eyebrow">Blog</span>
      <h2>Artigos &amp; Dicas</h2>
      <p>Escrevemos sobre o que nos perguntam mais vezes — preços, prazos e o que muda de facto nos resultados.</p>
    </div>
    <div class="posts reveal">
      ${D.artigos
        .map(
          (a) => `<a class="post" href="${a.url}">
        <img src="${r}assets/img/${a.img}" alt="" width="600" height="375" loading="lazy">
        <div class="post__body">
          <time datetime="${a.data}">${esc(a.dataLegivel)}</time>
          <h3>${esc(a.titulo)}</h3>
          <span class="link-arrow">Ler artigo ${SETA}</span>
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
        <span>Leitura relacionada</span>
        <h3>${esc(a.titulo)}</h3>
      </div>
      <span class="link-arrow">Ler artigo ${SETA}</span>
    </a>
  </div>
</section>`;
}

/** Barra lateral das páginas de serviço: os outros serviços e um CTA. */
function sidebar(p, slugActual) {
  const r = rel(p.dir);
  return `
<aside class="sidebar">
  <div class="sidebar__box">
    <h3>Todos os serviços</h3>
    <ul>
      ${D.servicos
        .map(
          (s) =>
            `<li><a href="${r}servicos/${s.slug}/"${s.slug === slugActual ? ' aria-current="page"' : ""}>${esc(s.nav)}</a></li>`,
        )
        .join("\n      ")}
    </ul>
  </div>
  <div class="sidebar__box sidebar__cta">
    <h3>Precisa de um orçamento?</h3>
    <p>Diga-nos o que precisa e respondemos no mesmo dia útil.</p>
    <a class="btn btn-primary btn-block" href="${r}contacto/">Pedir Cotação</a>
  </div>
</aside>`;
}

/* --- JSON-LD ------------------------------------------------------------ */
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
  areaServed: { "@type": "Country", name: "Moçambique" },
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
  areaServed: { "@type": "Country", name: "Moçambique" },
});

/* --- Páginas ------------------------------------------------------------ */
const paginas = [];

/* Home ------------------------------------------------------------------- */
{
  const p = {
    dir: "",
    metaTitulo: "Agência360 — Criação de Websites e Marketing Digital em Moçambique",
    metaDesc:
      "Criação de websites em Moçambique, desenvolvimento web e lojas online. A Agência360 oferece marketing digital, gestão de redes sociais, branding e criação de logotipos para empresas.",
    jsonLd: [orgLd, faqLd(D.faqInicial)],
  };

  const destaques = D.servicos.filter((s) => s.destaque);

  const html = `${head(p)}${header(p)}

<section class="hero">
  <div class="container">
    <div class="hero-grid">
      <div>
        <span class="badge"><span class="dot"></span>Agência digital em Maputo</span>
        <h1>Agência Digital Mais <em>Premiada</em> de Moçambique</h1>
        <p class="hero-sub">Como uma das principais agências de marketing digital de Moçambique, catapultamos a presença da sua empresa para a estratosfera.</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="contacto/">Entrar em Contacto</a>
          <a class="btn btn-ghost-light btn-lg" href="servicos/">Ver Serviços</a>
        </div>
      </div>

      <div class="hero-card">
        <div class="hero-card__head">
          <span>O que fazemos</span>
          <span class="status-pill"><i></i>Disponível</span>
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
        <img src="assets/img/sobre.jpg" alt="Equipa da Agência360 a trabalhar num projecto digital" width="800" height="600" loading="lazy">
        <div class="about-media__badge">
          <strong>360°</strong>
          <span>Serviço completo</span>
        </div>
      </div>
      <div class="reveal">
        <span class="eyebrow">Sobre Nós</span>
        <h2>Impulsionamos o Seu Crescimento Digital</h2>
        <div class="prose">
          <p>Ajudamos empresas a crescer através de estratégias digitais orientadas para resultados. Combinamos criatividade, tecnologia e marketing para desenvolver websites, marcas e campanhas que aumentam a visibilidade, atraem clientes e impulsionam o crescimento dos negócios.</p>
          <p>Trabalhamos lado a lado com empresas de todas as dimensões, oferecendo soluções personalizadas em desenvolvimento web, marketing digital, SEO, branding e gestão de redes sociais.</p>
        </div>
        <ul class="checklist">
          <li>${ico("check-circle")}<span>Websites entregues em 5 a 15 dias úteis</span></li>
          <li>${ico("check-circle")}<span>Domínio, alojamento e e-mail configurados por nós</span></li>
          <li>${ico("check-circle")}<span>Pagamento por M-Pesa, e-Mola, mKesh ou transferência</span></li>
        </ul>
        <a class="btn btn-ghost" href="sobre-nos/">Ver Mais</a>
      </div>
    </div>
  </div>
</section>

${blocoServicos(p, {
  eyebrow: "Serviços",
  titulo: "Nossos Serviços",
  soDestaque: true,
  fundo: "section section--mist",
  intro:
    "Precisamos ver o Marketing Digital como uma ferramenta essencial para o crescimento de empresas de todos os tamanhos, permitindo que qualquer negócio alcance um público global com apenas um clique.",
})}
${blocoProcesso()}
${blocoParceiros(p)}
${blocoArtigos(p)}
${blocoFaq(D.faqInicial, "Perguntas Frequentes (FAQ)", "section")}
${blocoCta(p)}
${footer(p)}`;

  paginas.push({ dir: "", html });
}

/* Sobre Nós -------------------------------------------------------------- */
{
  const p = {
    dir: "sobre-nos",
    metaTitulo: "Sobre Nós | Agência360",
    metaDesc:
      "Conheça a Agência360: uma equipa de profissionais dedicados a criar soluções digitais eficazes para empresas em Moçambique.",
    jsonLd: orgLd,
  };

  const valores = [
    [
      "Qualidade",
      "Cada projecto é desenvolvido com rigor e atenção ao detalhe, do primeiro esboço até ao lançamento.",
    ],
    [
      "Transparência",
      "Prazos, preços e âmbito ficam escritos antes de começar. Sem surpresas a meio do trabalho.",
    ],
    [
      "Compromisso",
      "Acompanhamos o projecto depois de entregue. Um website que ninguém mantém deixa de dar resultado.",
    ],
    [
      "Inovação",
      "Melhoria contínua: revemos o que fazemos à medida que as ferramentas e o mercado mudam.",
    ],
  ];

  const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: "Impulsionamos o Seu Crescimento Digital",
  eyebrow: "Sobre Nós",
  intro:
    "Ajudamos empresas a crescer através de estratégias digitais orientadas para resultados.",
  crumbs: [{ txt: "Home", href: "" }, { txt: "Sobre Nós" }],
})}
${blocoEstatisticas()}

<section class="section">
  <div class="container">
    <div class="about-grid">
      <div class="about-media reveal">
        <img src="../assets/img/sobre.jpg" alt="Equipa da Agência360" width="800" height="600" loading="lazy">
      </div>
      <div class="reveal">
        <span class="eyebrow">Ideias</span>
        <h2>Damos vida às suas ideias</h2>
        <div class="prose">
          <p>Transformamos ideias em soluções digitais reais, combinando criatividade, estratégia e tecnologia. Desenvolvemos projectos com foco em resultados, inovação e qualidade, garantindo uma execução cuidada em cada etapa.</p>
          <p>O nosso objectivo é ajudar a sua empresa a crescer, melhorar a sua presença digital e alcançar melhores resultados através de soluções eficientes e bem estruturadas.</p>
        </div>
      </div>
    </div>
  </div>
</section>

${blocoBeneficios(
  "Os Nossos Valores",
  "A nossa abordagem assenta em princípios sólidos de qualidade, transparência e compromisso com os resultados. Acreditamos em relações de confiança com os nossos clientes, baseadas na comunicação clara, na responsabilidade e na entrega consistente de soluções eficazes.",
  valores,
)}

<section class="section">
  <div class="container">
    <div class="section-head section-head--center">
      <span class="eyebrow">Equipa</span>
      <h2>Conheça a Nossa Equipa</h2>
      <p>A nossa equipa é composta por profissionais dedicados, criativos e focados em resultados. Trabalhamos de forma colaborativa para desenvolver soluções digitais eficazes, garantindo qualidade, inovação e atenção ao detalhe em cada projecto.</p>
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
  eyebrow: "Serviços",
  titulo: "O que fazemos",
  intro: "Soluções digitais completas para empresas de todas as dimensões.",
  fundo: "section section--mist",
})}
${blocoCta(p)}
${footer(p)}`;

  paginas.push({ dir: "sobre-nos", html });
}

/* Serviços (hub) --------------------------------------------------------- */
{
  const p = {
    dir: "servicos",
    metaTitulo: "Serviços | Agência360",
    metaDesc:
      "Soluções digitais completas para ajudar empresas a crescer, fortalecer marcas e alcançar mais clientes online. Websites, lojas online, branding, redes sociais e mais.",
    jsonLd: orgLd,
  };

  const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: "Soluções Digitais Completas",
  eyebrow: "Nossos Serviços",
  intro:
    "Soluções digitais completas para ajudar empresas a crescer, fortalecer marcas e alcançar mais clientes online.",
  crumbs: [{ txt: "Home", href: "" }, { txt: "Serviços" }],
})}
${blocoServicos(p, {
  eyebrow: "Serviços",
  titulo: "O que fazemos",
  intro:
    "Precisamos ver o Marketing Digital como uma ferramenta essencial para o crescimento de empresas de todos os tamanhos, permitindo que qualquer negócio alcance um público global com apenas um clique.",
})}
${blocoProcesso()}
${blocoLanders(p, null)}
${blocoCta(p)}
${footer(p)}`;

  paginas.push({ dir: "servicos", html });
}

/* Páginas de serviço ----------------------------------------------------- */
D.servicos.forEach((s) => {
  const p = {
    dir: `servicos/${s.slug}`,
    metaTitulo: s.metaTitulo,
    metaDesc: s.metaDesc,
    jsonLd: [servicoLd(s), faqLd(s.faq)],
  };
  const r = rel(p.dir);

  const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: s.h1,
  eyebrow: s.subtitulo,
  intro: s.curto,
  crumbs: [
    { txt: "Home", href: "" },
    { txt: "Serviços", href: "servicos/" },
    { txt: s.titulo },
  ],
})}

<section class="section">
  <div class="container">
    <div class="service-grid">
      <div>
        <div class="prose reveal">
          <span class="eyebrow">Visão geral</span>
          <h2>${esc(s.subtitulo)}</h2>
          ${s.intro.map((t) => `<p>${esc(t)}</p>`).join("\n          ")}
          <h2>${esc(s.porqueTitulo)}</h2>
          ${s.porque.map((t) => `<p>${esc(t)}</p>`).join("\n          ")}
        </div>
        <div class="hero-actions" style="margin-top:2rem">
          <a class="btn btn-primary" href="${r}contacto/">Solicitar Cotação</a>
          <a class="btn btn-ghost" href="https://api.whatsapp.com/send?phone=${site.whatsapp}" target="_blank" rel="noopener">Falar no WhatsApp</a>
        </div>
      </div>
      ${sidebar(p, s.slug)}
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

/* Páginas por sector ----------------------------------------------------- */
D.landers.forEach((l) => {
  const p = {
    dir: `servicos/criacao-de-websites-mocambique/${l.slug}`,
    metaTitulo: l.metaTitulo,
    metaDesc: l.metaDesc,
    jsonLd: [
      servicoLd({ h1: l.h1, metaDesc: l.metaDesc, titulo: l.nav }),
      faqLd(l.faq),
    ],
  };
  const r = rel(p.dir);

  const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: l.h1,
  eyebrow: l.kicker,
  intro: l.curto,
  crumbs: [
    { txt: "Home", href: "" },
    { txt: "Serviços", href: "servicos/" },
    {
      txt: "Criação de Websites",
      href: "servicos/criacao-de-websites-mocambique/",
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
          <a class="btn btn-primary" href="${r}contacto/">Solicitar Cotação</a>
          <a class="btn btn-ghost" href="https://api.whatsapp.com/send?phone=${site.whatsapp}" target="_blank" rel="noopener">Falar no WhatsApp</a>
        </div>
      </div>
      ${sidebar(p, "criacao-de-websites-mocambique")}
    </div>
  </div>
</section>

${l.beneficios ? blocoBeneficios("Porquê connosco", "", l.beneficios) : ""}
${blocoLista(l.listaTitulo, "", l.lista, "section")}
${blocoProcesso()}
${blocoLanders(p, l.slug, "section section--mist")}
${blocoFaq(l.faq, "Perguntas Frequentes", "section")}
${blocoCta(p)}
${footer(p)}`;

  paginas.push({ dir: p.dir, html });
});

/* Portfólio -------------------------------------------------------------- */
{
  const p = {
    dir: "portfolio",
    metaTitulo: "Portfólio | Agência360",
    metaDesc:
      "Cada projecto representa a combinação de estratégia, criatividade e tecnologia para responder às necessidades únicas dos nossos clientes.",
    jsonLd: orgLd,
  };

  const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: "Soluções Desenvolvidas por Nós",
  eyebrow: "Nossos Trabalhos",
  intro:
    "Cada projecto representa a combinação de estratégia, criatividade e tecnologia para responder às necessidades únicas dos nossos clientes.",
  crumbs: [{ txt: "Home", href: "" }, { txt: "Portfólio" }],
})}

<section class="section">
  <div class="container">
    <!-- Este aviso é para quem publica o site, e deve sair daqui assim que
         os projectos reais entrarem. Ver o array "portfolio" em data.js. -->
    <p class="notice">
      ${ico("exclamation-triangle")}
      <span><strong>Marcadores por substituir.</strong> A página de portfólio do site original está vazia — não há trabalhos publicados. Estes seis cartões existem só para a grelha ter forma. Substitua-os pelos projectos reais em <code>build/data.js</code> (array <code>portfolio</code>) e volte a gerar o site.</span>
    </p>

    <div class="works reveal">
      ${D.portfolio
        .map(
          (w) => `<article class="work">
        <div class="work__thumb">Imagem por colocar</div>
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

${blocoCta(p, "Vamos Trabalhar!", "O seu projecto pode ser o próximo desta lista.")}
${footer(p)}`;

  paginas.push({ dir: "portfolio", html });
}

/* Contacto --------------------------------------------------------------- */
{
  const p = {
    dir: "contacto",
    metaTitulo: "Contacto | Agência360",
    metaDesc:
      "Tem um projecto em mente? Fale connosco e descubra como podemos ajudar a sua empresa com soluções digitais personalizadas.",
    jsonLd: orgLd,
  };

  const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: "Entre em Contacto Connosco",
  eyebrow: "Contacto",
  intro:
    "Tem um projecto em mente? Fale connosco e descubra como podemos ajudar a sua empresa com soluções digitais personalizadas.",
  crumbs: [{ txt: "Home", href: "" }, { txt: "Contacto" }],
  acoes: false,
})}

<section class="section">
  <div class="container">
    <div class="contact-grid">
      <div class="reveal">
        <span class="eyebrow">Vamos conversar</span>
        <h2>Diga-nos o que precisa</h2>
        <div class="prose">
          <p>Estamos prontos para ouvir as suas ideias e transformar o seu projecto em resultados reais. Trabalhamos com foco em soluções digitais eficientes, comunicação clara e acompanhamento próximo em todas as fases do processo.</p>
        </div>

        <div class="contact-card" style="margin-top:2rem">
          <ul>
            <li><span>${ico("envelope")}</span><span><strong>E-mail</strong><a href="mailto:${site.email}">${esc(site.email)}</a></span></li>
            <li><span>${ico("phone-alt")}</span><span><strong>Telefone</strong><a href="tel:${site.telefoneHref}">${esc(site.telefone)}</a> · ${esc(site.telefoneAlt)}</span></li>
            <li><span>${ico("map-marker-alt")}</span><span><strong>Escritório</strong>${esc(site.morada)}, ${esc(site.cidade)}</span></li>
            <li><span>${RELOGIO}</span><span><strong>Horário</strong>Segunda a Sexta, 8h–17h</span></li>
          </ul>
        </div>
      </div>

      <div class="reveal">
        <form class="form" id="form-contacto" data-wa="${site.whatsapp}" novalidate>
          <div class="form-row">
            <div class="field">
              <label for="f-nome">Nome *</label>
              <input id="f-nome" type="text" name="nome" required autocomplete="name" placeholder="O seu nome">
            </div>
            <div class="field">
              <label for="f-empresa">Empresa</label>
              <input id="f-empresa" type="text" name="empresa" autocomplete="organization" placeholder="Nome da empresa">
            </div>
          </div>
          <div class="form-row">
            <div class="field">
              <label for="f-email">E-mail *</label>
              <input id="f-email" type="email" name="email" required autocomplete="email" placeholder="nome@empresa.co.mz">
            </div>
            <div class="field">
              <label for="f-telefone">Telefone</label>
              <input id="f-telefone" type="tel" name="telefone" autocomplete="tel" placeholder="+258 ...">
            </div>
          </div>
          <div class="field">
            <label for="f-servico">Serviço</label>
            <select id="f-servico" name="servico">
              <option value="">Seleccionar…</option>
              ${D.servicos.map((s) => `<option>${esc(s.titulo)}</option>`).join("\n              ")}
              <option>Outro</option>
            </select>
          </div>
          <div class="field">
            <label for="f-mensagem">Mensagem *</label>
            <textarea id="f-mensagem" name="mensagem" required rows="5" placeholder="Conte-nos o essencial: objectivo, prazo e orçamento previsto."></textarea>
          </div>
          <button class="btn btn-primary btn-lg" type="submit">Enviar Mensagem</button>
          <p class="form-note" id="form-nota" aria-live="polite">O formulário abre o WhatsApp com o pedido já escrito — sem servidor pelo meio, nenhum contacto se perde.</p>
        </form>
      </div>
    </div>
  </div>
</section>

${blocoFaq(D.faqInicial.slice(0, 6), "Perguntas Frequentes")}
${footer(p)}`;

  paginas.push({ dir: "contacto", html });
}

/* Páginas legais --------------------------------------------------------- */
D.legais.forEach((l) => {
  const p = {
    dir: l.slug,
    metaTitulo: `${l.titulo} | Agência360`,
    metaDesc: l.metaDesc,
  };

  const html = `${head(p)}${header(p)}
${pageHead(p, {
  h1: l.titulo,
  crumbs: [{ txt: "Home", href: "" }, { txt: l.titulo }],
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

  paginas.push({ dir: l.slug, html });
});

/* --- Escrita ------------------------------------------------------------ */
let n = 0;
paginas.forEach((pg) => {
  const destino = path.join(RAIZ, pg.dir);
  fs.mkdirSync(destino, { recursive: true });
  // Limpa linhas em branco a mais deixadas pelos blocos condicionais
  const html = pg.html.replace(/\n{3,}/g, "\n\n");
  fs.writeFileSync(path.join(destino, "index.html"), html, "utf8");
  n++;
  console.log(`  ${pg.dir === "" ? "/" : "/" + pg.dir + "/"}`);
});

/* --- robots.txt e sitemap.xml ------------------------------------------ */
const urls = paginas.map((pg) => `${site.url}/${pg.dir ? pg.dir + "/" : ""}`);
fs.writeFileSync(
  path.join(RAIZ, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`,
  "utf8",
);
fs.writeFileSync(
  path.join(RAIZ, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
  "utf8",
);

console.log(`\n${n} páginas geradas, mais sitemap.xml e robots.txt.`);
