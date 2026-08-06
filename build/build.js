/* =========================================================================
   Agência360 — gerador do site estático.
   Corre com:  node build/build.js
   Lê o conteúdo de data.js e escreve o HTML na raiz do projecto.

   Porquê um gerador e não 22 ficheiros escritos à mão: o cabeçalho, o
   rodapé e o menu são iguais em todas as páginas. Mudar um contacto
   passaria a ser mudá-lo em 22 sítios — e mais tarde ou mais cedo um
   deles ficava para trás.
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

const ico = (nome, cls = "") => {
  const i = ICONES[nome];
  if (!i) throw new Error(`ícone desconhecido: ${nome}`);
  return `<svg class="${cls}" viewBox="${i.vb}" fill="currentColor" aria-hidden="true"><path d="${i.d}"/></svg>`;
};

const icoWhatsapp = ico("whatsapp");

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
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Work+Sans:wght@400;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}assets/css/style.css">
${p.jsonLd ? `<script type="application/ld+json">${JSON.stringify(p.jsonLd)}</script>` : ""}
</head>
<body>
<a class="skip" href="#conteudo">Saltar para o conteúdo</a>`;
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

  return `
<header class="header">
  <div class="shell header__inner">
    <a class="header__logo" href="${r}" aria-label="${esc(site.nome)} — página inicial">
      <img src="${r}assets/img/logo.png" alt="${esc(site.nome)}" width="1024" height="358">
    </a>

    <button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Abrir menu">
      <span></span>
    </button>

    <ul class="nav" id="nav" data-open="false">
      <li><a href="${r}"${activo("")}>Home</a></li>
      <li><a href="${r}sobre-nos/"${activo("sobre-nos")}>Sobre Nós</a></li>
      <li class="nav__parent">
        <a href="${r}servicos/"${activo("servicos")}>Serviços</a>
        <ul class="nav__sub">
          ${submenu}
        </ul>
      </li>
      <li><a href="${r}portfolio/"${activo("portfolio")}>Portfólio</a></li>
      <li><a href="${r}contacto/"${activo("contacto")}>Contacto</a></li>
    </ul>

    <a class="btn btn--primary header__cta" href="${r}contacto/">Pedir Cotação</a>
  </div>
</header>

<main id="conteudo">`;
}

/* --- Rodapé ------------------------------------------------------------- */
function footer(p) {
  const r = rel(p.dir);
  const servicosLinks = D.servicos
    .slice(0, 5)
    .map((s) => `<li><a href="${r}servicos/${s.slug}/">${esc(s.nav)}</a></li>`)
    .join("\n        ");
  const landersLinks = D.landers
    .map(
      (l) =>
        `<li><a href="${r}servicos/criacao-de-websites-mocambique/${l.slug}/">${esc(l.nav)}</a></li>`,
    )
    .join("\n        ");

  return `
</main>

<footer class="footer">
  <div class="shell">
    <div class="footer__grid">
      <div class="footer__brand">
        <img src="${r}assets/img/logo.png" alt="${esc(site.nome)}" width="1024" height="358">
        <p>${esc(site.descricao)}</p>
        <div class="footer__social">
          <a href="${site.instagram}" aria-label="Instagram da ${esc(site.nome)}" target="_blank" rel="noopener">${ico("instagram")}</a>
        </div>
      </div>

      <div>
        <h2>Contactos</h2>
        <ul class="footer__contacts">
          <li>${ico("map-marker-alt")}<span>${esc(site.morada)}, ${esc(site.cidade)}</span></li>
          <li>${ico("envelope")}<a href="mailto:${site.email}">${esc(site.email)}</a></li>
          <li>${ico("phone-alt")}<a href="tel:${site.telefoneHref}">${esc(site.telefone)}</a></li>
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

<a class="wa" href="https://api.whatsapp.com/send?phone=${site.whatsapp}&text=${encodeURIComponent("Olá, vim através do vosso website e gostaria de pedir mais informações ou um orçamento.")}" target="_blank" rel="noopener" aria-label="Falar connosco pelo WhatsApp">${icoWhatsapp}</a>

<script src="${r}assets/js/main.js" defer></script>
</body>
</html>`;
}

/* --- Blocos reutilizáveis ---------------------------------------------- */
function heroPagina(p, { h1, kicker, intro, crumbs }) {
  const r = rel(p.dir);
  const migalhas = crumbs
    ? `<ul class="crumbs">${crumbs
        .map((c) =>
          c.href
            ? `<li><a href="${r}${c.href}">${esc(c.txt)}</a></li>`
            : `<li>${esc(c.txt)}</li>`,
        )
        .join("")}</ul>`
    : "";
  return `
<section class="hero hero--page">
  <div class="shell">
    ${migalhas}
    ${kicker ? `<span class="eyebrow">${esc(kicker)}</span>` : ""}
    <h1>${esc(h1)}</h1>
    ${intro ? `<p class="hero__sub">${esc(intro)}</p>` : ""}
    <div class="hero__actions">
      <a class="btn btn--primary" href="${r}contacto/">Pedir Cotação</a>
      <a class="btn btn--outline-light" href="${r}servicos/">Ver Serviços</a>
    </div>
  </div>
</section>`;
}

/* Barra de números: em cada coluna o número e o rótulo ficam lado a lado,
   como as duas colunas internas de 50% do original.                       */
function barraEstatisticas() {
  if (!D.estatisticas.length) return "";
  return `
<section class="stats" aria-label="Números da agência">
  <ul class="shell">
    ${D.estatisticas
      .map(
        (e) => `<li>
      <b data-count="${e.valor}" data-suffix="${e.sufixo}">0${e.sufixo}</b>
      <span>${esc(e.rotulo)}</span>
    </li>`,
      )
      .join("\n    ")}
  </ul>
</section>`;
}

function blocoFaq(itens, titulo = "Perguntas Frequentes") {
  if (!itens || !itens.length) return "";
  return `
<section class="section section--tint">
  <div class="shell">
    <div class="section-head">
      <span class="eyebrow">FAQ</span>
      <h2>${esc(titulo)}</h2>
    </div>
    <div class="faq">
      ${itens
        .map(
          ([q, a], i) => `<div class="faq__item" data-open="false">
        <button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-${i}">${esc(q)}</button>
        <div class="faq__a" id="faq-${i}"><div><p>${esc(a)}</p></div></div>
      </div>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
}

function blocoCta(p, titulo = "Vamos Trabalhar!", texto = "") {
  const r = rel(p.dir);
  return `
<section class="section">
  <div class="shell">
    <div class="cta reveal">
      <span class="eyebrow eyebrow--light">Solicitar Orçamento</span>
      <h2>${esc(titulo)}</h2>
      ${texto ? `<p>${esc(texto)}</p>` : ""}
      <a class="btn btn--primary" href="${r}contacto/">Entrar em Contacto</a>
    </div>
  </div>
</section>`;
}

function blocoProcesso() {
  return `
<section class="section">
  <div class="shell">
    <div class="section-head">
      <span class="eyebrow">O Nosso Processo</span>
      <h2>Como Trabalhamos</h2>
      <p>Um website bem desenvolvido não é apenas uma presença online — é uma ferramenta de vendas activa. Trabalhamos com estratégia, design e tecnologia para garantir que o seu site transmite credibilidade e converte visitantes em clientes.</p>
    </div>
    <ol class="steps reveal">
      ${D.processo
        .map(
          ([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`,
        )
        .join("\n      ")}
    </ol>
  </div>
</section>`;
}

function blocoLanders(p, actual) {
  const r = rel(p.dir);
  const itens = D.landers.filter((l) => l.slug !== actual);
  return `
<section class="section section--lav">
  <div class="shell">
    <div class="section-head">
      <span class="eyebrow">Websites Personalizados</span>
      <h2>Explore os Nossos Modelos por Sector</h2>
      <p>Escolha um segmento e descubra exemplos de websites desenvolvidos para diferentes áreas de negócio.</p>
    </div>
    <div class="grid grid--3 reveal">${itens
        .map(
          (l) => `<a class="card card--plain" href="${r}servicos/criacao-de-websites-mocambique/${l.slug}/">
        <h3>${esc(l.nav)}</h3>
        <p>${esc(l.curto)}</p>
        <span class="card__more">Saber mais</span>
      </a>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
}

/* Cartões de serviço: ícone em círculo à esquerda do título, descrição por
   baixo — o icon-box do Elementor com position-inline-start.
   `soDestaque` mostra os seis que aparecem na página inicial do original.  */
function grelhaServicos(
  p,
  { titulo, eyebrow, intro, excluir, soDestaque, fundo },
) {
  const r = rel(p.dir);
  let itens = D.servicos.filter((s) => s.slug !== excluir);
  if (soDestaque) itens = itens.filter((s) => s.destaque);
  return `
<section class="${fundo || "section"}" id="servicos">
  <div class="shell">
    <div class="section-head">
      <span class="eyebrow">${esc(eyebrow)}</span>
      <h2>${esc(titulo)}</h2>
      ${intro ? `<p>${esc(intro)}</p>` : ""}
    </div>
    <div class="cards reveal">
      ${itens
        .map(
          (s) => `<a class="card" href="${r}servicos/${s.slug}/">
        <span class="card__head">
          <span class="card__icon ${s.cor}">${ico(s.icone)}</span>
          <h3>${esc(s.titulo)}</h3>
        </span>
        <p>${esc(s.curto)}</p>
      </a>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
}

function blocoLista(titulo, intro, itens) {
  if (!itens || !itens.length) return "";
  return `
<section class="section">
  <div class="shell">
    <div class="section-head">
      <h2>${esc(titulo)}</h2>
      ${intro ? `<p>${esc(intro)}</p>` : ""}
    </div>
    <ul class="checks reveal">
      ${itens
        .map((i) => `<li>${ico("check")}<span>${esc(i)}</span></li>`)
        .join("\n      ")}
    </ul>
  </div>
</section>`;
}

function blocoBeneficios(titulo, intro, itens) {
  if (!itens || !itens.length) return "";
  return `
<section class="section section--tint">
  <div class="shell">
    <div class="section-head">
      <span class="eyebrow">Vantagens</span>
      <h2>${esc(titulo)}</h2>
      ${intro ? `<p>${esc(intro)}</p>` : ""}
    </div>
    <div class="grid grid--2 reveal">
      ${itens
        .map(
          ([t, d]) =>
            `<div class="card card--plain"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
}

function blocoPrecos(p, precos) {
  if (!precos) return "";
  const r = rel(p.dir);
  return `
<section class="section">
  <div class="shell">
    <div class="section-head">
      <h2>${esc(precos.titulo)}</h2>
      <p>${esc(precos.intro)}</p>
    </div>
    <div class="grid grid--3 reveal">
      ${precos.planos
        .map(
          (pl) => `<div class="plano${pl.destaque ? " plano--destaque" : ""}">
        <h3>${esc(pl.nome)}</h3>
        <p class="preco">${esc(pl.preco)}</p>
        <p class="periodo">${esc(pl.periodo)}</p>
        <ul>
          ${pl.itens.map((i) => `<li>${ico("check")}<span>${esc(i)}</span></li>`).join("\n          ")}
        </ul>
        <a class="btn btn--primary btn--sm" href="${r}contacto/">Contactar Agora</a>
      </div>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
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

  const html = `${head(p)}${header(p)}

<!-- Hero: foto de fundo + sobreposição #182951 a 83% + padrão de pontos no
     canto superior direito, padding 225/150. Tudo centrado, como no
     original. O H1 lá tem a classe elementor-invisible com animação
     fadeInUp; aqui é a classe .reveal que faz o mesmo. -->
<section class="hero">
  <div class="shell">
    <h1 class="reveal">Agência Digital Mais Premiada de Moçambique</h1>
    <p class="hero__sub">Como uma das principais agências de marketing digital da Moçambique, catapultamos a presença da sua empresa para a estratosfera.</p>
    <div class="hero__actions">
      <a class="btn btn--primary" href="contacto/">Entrar em Contacto</a>
    </div>
  </div>
</section>

${barraEstatisticas()}

<section class="section--cinza">
  <div class="shell split">
    <div class="reveal">
      <img src="assets/img/sobre.jpg" alt="Equipa da Agência360 a trabalhar num projecto digital" width="800" height="600" loading="lazy">
    </div>
    <div class="prose reveal">
      <span class="eyebrow">Sobre Nós</span>
      <h2>Impulsionamos o Seu Crescimento Digital</h2>
      <p>Ajudamos empresas a crescer através de estratégias digitais orientadas para resultados. Combinamos criatividade, tecnologia e marketing para desenvolver websites, marcas e campanhas que aumentam a visibilidade, atraem clientes e impulsionam o crescimento dos negócios.</p>
      <p>Trabalhamos lado a lado com empresas de todas as dimensões, oferecendo soluções personalizadas em desenvolvimento web, marketing digital, SEO, branding e gestão de redes sociais.</p>
      <p><a class="btn btn--ghost" href="sobre-nos/">Ver Mais</a></p>
    </div>
  </div>
</section>

${grelhaServicos(p, {
  eyebrow: "serviços",
  titulo: "Nossos Serviços",
  soDestaque: true,
  intro:
    "Precisamos ver o Marketing Digital como uma ferramenta essencial para o crescimento de empresas de todos os tamanhos, permitindo que qualquer negócio alcance um público global com apenas um clique.",
})}

<section class="section--branco">
  <div class="shell">
    <div class="partners-box reveal">
      <h2>Nossos Parceiros e Plataformas</h2>
      <div class="partners">
        ${D.parceiros
          .map(
            (x) =>
              `<img src="assets/img/${x.img}" alt="${esc(x.nome)}" height="46" loading="lazy">`,
          )
          .join("\n        ")}
      </div>
    </div>
  </div>
</section>

<section class="section--lav">
  <div class="shell">
    <div class="section-head">
      <h2>Artigos &amp; Dicas</h2>
    </div>
    <div class="posts reveal">
      ${D.artigos
        .map(
          (a) => `<a class="post" href="${a.url}">
        <img src="assets/img/${a.img}" alt="" width="600" height="375" loading="lazy">
        <div class="post__body">
          <h3>${esc(a.titulo)}</h3>
          <time datetime="${a.data}">${esc(a.dataLegivel)}</time>
          <span class="mais">Ler Mais »</span>
        </div>
      </a>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>

${blocoCta(p)}
${blocoFaq(D.faqInicial, "Perguntas Frequentes (FAQ)")}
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

  const html = `${head(p)}${header(p)}
${heroPagina(p, {
  h1: "Impulsionamos o Seu Crescimento Digital",
  kicker: "Sobre Nós",
  intro:
    "Ajudamos empresas a crescer através de estratégias digitais orientadas para resultados.",
  crumbs: [{ txt: "Home", href: "" }, { txt: "Sobre Nós" }],
})}

${barraEstatisticas()}

<section class="section">
  <div class="shell split">
    <div class="reveal">
      <img src="../assets/img/sobre.jpg" alt="Equipa da Agência360" width="800" height="600" loading="lazy">
    </div>
    <div class="prose reveal">
      <span class="eyebrow">Ideias</span>
      <h2>Damos vida às suas ideias</h2>
      <p>Transformamos ideias em soluções digitais reais, combinando criatividade, estratégia e tecnologia. Desenvolvemos projectos com foco em resultados, inovação e qualidade, garantindo uma execução cuidada em cada etapa.</p>
      <p>O nosso objectivo é ajudar a sua empresa a crescer, melhorar a sua presença digital e alcançar melhores resultados através de soluções eficientes e bem estruturadas.</p>
    </div>
  </div>
</section>

<section class="section section--tint">
  <div class="shell">
    <div class="section-head">
      <span class="eyebrow">Princípios</span>
      <h2>Os Nossos Valores</h2>
      <p>A nossa abordagem assenta em princípios sólidos de qualidade, transparência e compromisso com os resultados. Acreditamos em relações de confiança com os nossos clientes, baseadas na comunicação clara, na responsabilidade e na entrega consistente de soluções eficazes.</p>
      <p>Trabalhamos com foco na inovação e na melhoria contínua, garantindo que cada projecto é desenvolvido com rigor, atenção ao detalhe e orientação para o sucesso do cliente.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="shell">
    <div class="section-head">
      <span class="eyebrow">Equipa</span>
      <h2>Conheça a Nossa Equipa</h2>
      <p>A nossa equipa é composta por profissionais dedicados, criativos e focados em resultados. Trabalhamos de forma colaborativa para desenvolver soluções digitais eficazes, garantindo qualidade, inovação e atenção ao detalhe em cada projecto.</p>
    </div>
    <div class="grid grid--4 reveal">
      ${D.equipa
        .map((m) => {
          const iniciais = m.nome
            .split(" ")
            .filter((w) => w.length > 2)
            .slice(0, 2)
            .map((w) => w[0])
            .join("");
          return `<div class="card person">
        <span class="person__avatar" aria-hidden="true">${esc(iniciais)}</span>
        <h3>${esc(m.nome)}</h3>
        <span>${esc(m.cargo)}</span>
        ${m.linkedin ? `<a href="${m.linkedin}" target="_blank" rel="noopener">LinkedIn</a>` : ""}
      </div>`;
        })
        .join("\n      ")}
    </div>
  </div>
</section>

${grelhaServicos(p, {
  eyebrow: "Serviços",
  titulo: "O que fazemos",
  intro: "Soluções digitais completas para empresas de todas as dimensões.",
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
${heroPagina(p, {
  h1: "Soluções Digitais Completas",
  kicker: "Nossos Serviços",
  intro:
    "Soluções digitais completas para ajudar empresas a crescer, fortalecer marcas e alcançar mais clientes online.",
  crumbs: [{ txt: "Home", href: "" }, { txt: "Serviços" }],
})}

${grelhaServicos(p, {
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
${heroPagina(p, {
  h1: s.h1,
  kicker: s.subtitulo,
  intro: s.curto,
  crumbs: [
    { txt: "Home", href: "" },
    { txt: "Serviços", href: "servicos/" },
    { txt: s.titulo },
  ],
})}

<section class="section">
  <div class="shell">
    <div class="section-head">
      <h2>${esc(s.subtitulo)}</h2>
    </div>
    <div class="prose reveal" style="max-width:52rem;margin-inline:auto">
      ${s.intro.map((t) => `<p>${esc(t)}</p>`).join("\n      ")}
      <p style="text-align:center"><a class="btn btn--primary" href="${r}contacto/">Solicitar Cotação</a></p>
    </div>
  </div>
</section>

<section class="section section--tint">
  <div class="shell">
    <div class="section-head">
      <h2>${esc(s.porqueTitulo)}</h2>
    </div>
    <div class="prose reveal" style="max-width:52rem;margin-inline:auto">
      ${s.porque.map((t) => `<p>${esc(t)}</p>`).join("\n      ")}
    </div>
  </div>
</section>

${blocoLista(s.listaTitulo || "", s.listaIntro || "", s.lista)}
${blocoPrecos(p, s.precos)}
${blocoBeneficios(s.beneficiosTitulo || "", s.beneficiosIntro || "", s.beneficios)}
${s.mostrarProcesso ? blocoProcesso() : ""}
${s.mostrarLanders ? blocoLanders(p, null) : ""}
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
    jsonLd: [servicoLd({ h1: l.h1, metaDesc: l.metaDesc, titulo: l.nav }), faqLd(l.faq)],
  };
  const r = rel(p.dir);

  const html = `${head(p)}${header(p)}
${heroPagina(p, {
  h1: l.h1,
  kicker: l.kicker,
  intro: l.curto,
  crumbs: [
    { txt: "Home", href: "" },
    { txt: "Serviços", href: "servicos/" },
    { txt: "Criação de Websites", href: "servicos/criacao-de-websites-mocambique/" },
    { txt: l.nav },
  ],
})}

<section class="section">
  <div class="shell">
    <div class="prose reveal" style="max-width:52rem;margin-inline:auto">
      ${l.intro.map((t) => `<p>${esc(t)}</p>`).join("\n      ")}
      <p style="text-align:center"><a class="btn btn--primary" href="${r}contacto/">Solicitar Cotação</a></p>
    </div>
  </div>
</section>

<section class="section section--tint">
  <div class="shell">
    <div class="section-head">
      <h2>${esc(l.porqueTitulo)}</h2>
    </div>
    <div class="prose reveal" style="max-width:52rem;margin-inline:auto">
      ${l.porque.map((t) => `<p>${esc(t)}</p>`).join("\n      ")}
    </div>
  </div>
</section>

${l.beneficios ? blocoBeneficios("Porquê connosco", "", l.beneficios) : ""}
${blocoLista(l.listaTitulo, "", l.lista)}
${blocoProcesso()}
${blocoLanders(p, l.slug)}
${blocoFaq(l.faq)}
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
${heroPagina(p, {
  h1: "Soluções Desenvolvidas por Nós",
  kicker: "Nossos Trabalhos",
  intro:
    "Cada projecto representa a combinação de estratégia, criatividade e tecnologia para responder às necessidades únicas dos nossos clientes.",
  crumbs: [{ txt: "Home", href: "" }, { txt: "Portfólio" }],
})}

<section class="section">
  <div class="shell">
    <!-- Este aviso é para quem publica o site, e deve sair daqui assim que
         os projectos reais entrarem. Ver o array "portfolio" em data.js. -->
    <p class="aviso">
      ${ico("exclamation-triangle")}
      <span><strong>Marcadores por substituir.</strong> A página de portfólio do site original está vazia — não há trabalhos publicados. Estes seis cartões existem só para a grelha ter forma. Substitua-os pelos projectos reais em <code>build/data.js</code> (array <code>portfolio</code>) e volte a gerar o site.</span>
    </p>

    <div class="grid grid--3 reveal">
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
${heroPagina(p, {
  h1: "Entre em Contacto Connosco",
  kicker: "Contacto",
  intro:
    "Tem um projecto em mente? Fale connosco e descubra como podemos ajudar a sua empresa com soluções digitais personalizadas.",
  crumbs: [{ txt: "Home", href: "" }, { txt: "Contacto" }],
})}

<section class="section">
  <div class="shell contact-grid">
    <div class="prose reveal">
      <h2>Vamos Conversar!</h2>
      <p>Estamos prontos para ouvir as suas ideias e transformar o seu projecto em resultados reais. Trabalhamos com foco em soluções digitais eficientes, comunicação clara e acompanhamento próximo em todas as fases do processo.</p>

      <div class="contact-card" style="margin-top:2rem">
        <ul>
          <li><span class="ico">${ico("envelope")}</span><a href="mailto:${site.email}">${esc(site.email)}</a></li>
          <li><span class="ico">${ico("phone-alt")}</span><span><a href="tel:${site.telefoneHref}">${esc(site.telefone)}</a> ou ${esc(site.telefoneAlt)}</span></li>
          <li><span class="ico">${ico("map-marker-alt")}</span><span>${esc(site.morada)}, ${esc(site.cidade)}</span></li>
        </ul>
      </div>
    </div>

    <div class="reveal">
      <form id="form-contacto" data-wa="${site.whatsapp}" novalidate>
        <label class="field"><span>Nome *</span>
          <input type="text" name="nome" required autocomplete="name" placeholder="O seu nome"></label>
        <label class="field"><span>Empresa</span>
          <input type="text" name="empresa" autocomplete="organization" placeholder="Nome da empresa"></label>
        <label class="field"><span>E-mail *</span>
          <input type="email" name="email" required autocomplete="email" placeholder="nome@empresa.co.mz"></label>
        <label class="field"><span>Telefone</span>
          <input type="tel" name="telefone" autocomplete="tel" placeholder="+258 ..."></label>
        <label class="field"><span>Serviço</span>
          <select name="servico">
            <option value="">Seleccionar…</option>
            ${D.servicos.map((s) => `<option>${esc(s.titulo)}</option>`).join("\n            ")}
            <option>Outro</option>
          </select></label>
        <label class="field"><span>Mensagem *</span>
          <textarea name="mensagem" required rows="5" placeholder="Conte-nos o essencial: objectivo, prazo e orçamento previsto."></textarea></label>
        <button class="btn btn--primary" type="submit">Enviar Mensagem</button>
        <p class="form-note" id="form-nota" aria-live="polite">O formulário abre o WhatsApp com o pedido já escrito — sem servidor pelo meio, nenhum contacto se perde.</p>
      </form>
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
${heroPagina(p, {
  h1: l.titulo,
  crumbs: [{ txt: "Home", href: "" }, { txt: l.titulo }],
})}

<section class="section">
  <div class="shell">
    <div class="prose" style="max-width:48rem;margin-inline:auto">
      ${l.seccoes
        .map(
          ([t, d], i) =>
            `<h2 style="font-size:1.3rem;margin-top:2.25rem">${i + 1}. ${esc(t)}</h2>\n      <p>${esc(d)}</p>`,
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
