/* =========================================================================
   Gerador da MAQUETA de proposta — escreve as 22 páginas em /proposta/.

   Usa exactamente o mesmo build/data.js do site actual: o conteúdo é único,
   só muda a apresentação. Se um texto for corrigido no data.js, corrige-se
   nas duas versões de uma vez.

   Corre com:  node build/imagens-proposta.js && node build/proposta.js
   ========================================================================= */

const fs = require("fs");
const path = require("path");
const D = require("./data");
const ICONES = require("./icones");

const RAIZ = path.join(__dirname, "..", "proposta");
const { site } = D;

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Prefixo relativo, contado a partir de /proposta/. */
const rel = (dir) => (dir === "" ? "" : "../".repeat(dir.split("/").length));

const seta = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;

const ico = (nome) => {
  const i = ICONES[nome];
  return i
    ? `<svg viewBox="${i.vb}" fill="currentColor" aria-hidden="true"><path d="${i.d}"/></svg>`
    : "";
};

const IMAGENS = [
  "trabalho-1.svg",
  "trabalho-2.svg",
  "trabalho-3.svg",
  "trabalho-4.svg",
  "trabalho-5.svg",
  "trabalho-6.svg",
];

/* --- Cabeça ------------------------------------------------------------- */
function head(p) {
  const r = rel(p.dir);
  return `<!doctype html>
<html lang="pt-MZ">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.titulo)} — Proposta Agência360</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="${r}../assets/img/favicon-32.png" sizes="32x32">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Work+Sans:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}proposta.css">
<script>
/* Antes de a página pintar, para não haver um flash branco a entrar no
   tema escuro. É a única razão para haver JavaScript em linha aqui. */
(function(){try{var t=localStorage.getItem("a360-tema");
if(t){document.documentElement.setAttribute("data-tema",t);}}catch(e){}})();
</script>
</head>
<body>
<a class="saltar" href="#conteudo">Saltar para o conteúdo</a>`;
}

/* --- Cabeçalho ---------------------------------------------------------- */
function cab(p) {
  const r = rel(p.dir);
  const act = (d) => (p.dir === d ? ' aria-current="page"' : "");
  const sub = D.servicos
    .map(
      (s) =>
        `<li><a href="${r}servicos/${s.slug}/"${act("servicos/" + s.slug)}>${esc(s.nav)}</a></li>`,
    )
    .join("\n            ");

  return `
<header class="cab">
  <div class="shell cab__in">
    <a class="cab__logo" href="${r}" aria-label="Agência360 — início">
      <img src="${r}../assets/img/logo.png" alt="Agência360" width="1024" height="358">
    </a>

    <button class="burger" type="button" data-menu-btn aria-expanded="false" aria-controls="menu" aria-label="Abrir menu"><span></span></button>

    <nav id="menu" data-aberto="false" aria-label="Principal">
      <ul>
        <li><a href="${r}"${act("")}>Início</a></li>
        <li><a href="${r}sobre-nos/"${act("sobre-nos")}>Sobre</a></li>
        <li class="tem-sub">
          <a href="${r}servicos/"${act("servicos")}>Serviços</a>
          <ul class="sub">
            ${sub}
          </ul>
        </li>
        <li><a href="${r}portfolio/"${act("portfolio")}>Trabalho</a></li>
        <li><a href="${r}contacto/"${act("contacto")}>Contacto</a></li>
      </ul>
    </nav>

    <button class="tema" type="button" data-tema-btn aria-pressed="false" aria-label="Mudar para tema escuro" title="Claro / escuro">
      <svg class="tema__sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/></svg>
      <svg class="tema__lua" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 13.2A9 9 0 1 1 10.8 3a7 7 0 0 0 10.2 10.2Z"/></svg>
    </button>

    <a class="btn btn--cheio btn--peq cab__cta" href="${r}contacto/">Pedir cotação</a>
  </div>
</header>

<main id="conteudo">`;
}

/* --- Rodapé ------------------------------------------------------------- */
function rod(p) {
  const r = rel(p.dir);
  const servs = D.servicos
    .map((s) => `<li><a href="${r}servicos/${s.slug}/">${esc(s.nav)}</a></li>`)
    .join("\n          ");
  const sect = D.landers
    .map(
      (l) =>
        `<li><a href="${r}servicos/criacao-de-websites-mocambique/${l.slug}/">${esc(l.nav)}</a></li>`,
    )
    .join("\n          ");

  return `
</main>

<footer class="rod">
  <div class="shell">
    <div class="rod__grid">
      <div>
        <img src="${r}../assets/img/logo.png" alt="Agência360" width="1024" height="358">
        <p>${esc(site.descricao)}</p>
      </div>
      <div>
        <h4>Contactos</h4>
        <ul>
          <li><a href="mailto:${site.email}">${esc(site.email)}</a></li>
          <li><a href="tel:${site.telefoneHref}">${esc(site.telefone)}</a></li>
          <li>${esc(site.morada)}, ${esc(site.cidade)}</li>
        </ul>
      </div>
      <div>
        <h4>Serviços</h4>
        <ul>
          ${servs}
        </ul>
      </div>
      <div>
        <h4>Por sector</h4>
        <ul>
          ${sect}
        </ul>
      </div>
    </div>
    <div class="rod__fim">
      <span>© <span data-ano>2026</span> ${esc(site.nome)}. ${esc(site.grupo)}.</span>
      <span><a href="${r}politicas-de-privacidade/">Privacidade</a> · <a href="${r}termos-e-condicoes/">Termos</a></span>
    </div>
  </div>
</footer>

<aside class="maqueta">
  <b>Maqueta de proposta</b>
  Direcção «clara e tipográfica», com alternador de tema. As imagens são
  marcadores. O site actual continua em <a href="${r}../">/</a>.
</aside>

<script src="${rel(p.dir)}proposta.js" defer></script>
</body>
</html>`;
}

/* --- Blocos ------------------------------------------------------------- */
function heroPagina(p, { tag, h1, sub, crumbs }) {
  const r = rel(p.dir);
  const mig = crumbs
    ? `<ul class="crumbs">${crumbs
        .map((c) =>
          c.href
            ? `<li><a href="${r}${c.href}">${esc(c.t)}</a></li>`
            : `<li>${esc(c.t)}</li>`,
        )
        .join("")}</ul>`
    : "";
  return `
<section class="hero hero--interno">
  <div class="shell">
    ${mig}
    <span class="tag">${esc(tag)}</span>
    <h1>${esc(h1)}</h1>
    ${sub ? `<p class="hero__sub">${esc(sub)}</p>` : ""}
    <div class="hero__acs">
      <a class="btn btn--cheio" href="${r}contacto/">Pedir cotação ${seta}</a>
      <a class="btn btn--vazio" href="${r}portfolio/">Ver trabalho</a>
    </div>
  </div>
</section>`;
}

function numeros() {
  if (!D.estatisticas.length) return "";
  return `
<div class="shell">
  <ul class="numeros">
    ${D.estatisticas
      .map(
        (e) =>
          `<li><b data-n="${e.valor}" data-s="${e.sufixo}">0${e.sufixo}</b><span>${esc(e.rotulo)}</span></li>`,
      )
      .join("\n    ")}
  </ul>
</div>`;
}

/* Cada serviço leva, por baixo, a ligação para o artigo do blog que responde
   à dúvida daquele serviço. É o que o webdesigns.ng faz («Read: ...») e é a
   única forma de os 32 artigos existentes trazerem algum contacto: hoje nada
   no site aponta para eles a partir do sítio onde a decisão é tomada.

   A ligação fica FORA do <a> do serviço — dois destinos diferentes não podem
   viver dentro da mesma ligação. */
function listaServicos(p, excluir) {
  const r = rel(p.dir);
  return `
<ul class="servicos rev">
  ${D.servicos
    .filter((s) => s.slug !== excluir)
    .map((s, i) => {
      const art = D.artigosPorServico[s.slug];
      return `<li class="servico">
    <a href="${r}servicos/${s.slug}/">
      <span class="servico__n">${String(i + 1).padStart(2, "0")}</span>
      <h3>${esc(s.titulo)}</h3>
      <p>${esc(s.curto)}</p>
      <span class="servico__seta">${seta}</span>
    </a>
    ${
      art
        ? `<p class="servico__art">Ler: <a href="${art.url}">${esc(art.titulo)}</a></p>`
        : ""
    }
  </li>`;
    })
    .join("\n  ")}
</ul>`;
}

function secCab(tag, h2, texto) {
  return `
<div class="sec__cab rev">
  <div>
    <span class="tag">${esc(tag)}</span>
    <h2>${esc(h2)}</h2>
  </div>
  ${texto ? `<p>${esc(texto)}</p>` : ""}
</div>`;
}

function blocoTrabalho(p, { titulo, texto, quantos }) {
  const r = rel(p.dir);
  const itens = D.portfolio.slice(0, quantos || 4);
  return `
<section class="sec sec--tinta">
  <div class="shell">
    ${secCab("Trabalho", titulo, texto)}
    <div class="trabalhos rev">
      ${itens
        .map(
          (w, i) => `<a class="trab" href="${r}portfolio/">
        <div class="trab__img"><img src="${r}img/${IMAGENS[i % IMAGENS.length]}" alt="" loading="lazy"></div>
        <div class="trab__meta"><h3>${esc(w.titulo)}</h3><span>${esc(w.categoria)}</span></div>
      </a>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
}

function blocoPassos() {
  return `
<section class="sec">
  <div class="shell">
    ${secCab("Como trabalhamos", "Seis passos, sem surpresas.", "O processo é sempre o mesmo, do primeiro contacto ao suporte depois da entrega.")}
    <div class="passos rev">
      ${D.processo
        .map(
          ([t, d], i) => `<div class="passo">
        <b>${String(i + 1).padStart(2, "0")}</b>
        <h3>${esc(t)}</h3>
        <p>${esc(d)}</p>
      </div>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
}

function blocoFaq(itens, titulo) {
  if (!itens || !itens.length) return "";
  return `
<section class="sec sec--tinta">
  <div class="shell">
    ${secCab("Perguntas frequentes", titulo || "O que nos costumam perguntar.", "")}
    <div class="faq rev">
      ${itens
        .map(
          ([q, a], i) => `<div class="faq__i" data-aberto="false">
        <button class="faq__q" type="button" aria-expanded="false" aria-controls="r${i}">${esc(q)}<span></span></button>
        <div class="faq__a" id="r${i}"><div><p>${esc(a)}</p></div></div>
      </div>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
}

function blocoFinal(p, h2, texto) {
  const r = rel(p.dir);
  return `
<section class="final">
  <div class="shell rev">
    <span class="tag tag--claro">Vamos trabalhar</span>
    <h2>${esc(h2)}</h2>
    <p>${esc(texto)}</p>
    <a class="btn" href="${r}contacto/">Pedir cotação ${seta}</a>
  </div>
</section>`;
}

function blocoLista(titulo, itens) {
  if (!itens || !itens.length) return "";
  return `
<section class="sec">
  <div class="shell">
    <h2 class="h2-simples rev">${esc(titulo)}</h2>
    <ul class="marcas rev">
      ${itens.map((i) => `<li>${esc(i)}</li>`).join("\n      ")}
    </ul>
  </div>
</section>`;
}

function blocoBeneficios(titulo, itens) {
  if (!itens || !itens.length) return "";
  return `
<section class="sec sec--tinta">
  <div class="shell">
    <h2 class="h2-simples rev">${esc(titulo)}</h2>
    <div class="beneficios rev">
      ${itens
        .map(
          ([t, d]) => `<div class="ben"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`,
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
<section class="sec">
  <div class="shell">
    ${secCab("Planos", precos.titulo, precos.intro)}
    <div class="planos rev">
      ${precos.planos
        .map(
          (pl) => `<div class="plano${pl.destaque ? " plano--d" : ""}">
        <h3>${esc(pl.nome)}</h3>
        <p class="plano__p">${esc(pl.preco)}<small>/ ${esc(pl.periodo)}</small></p>
        <ul>${pl.itens.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        <a class="btn btn--vazio btn--peq" href="${r}contacto/">Contactar</a>
      </div>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;
}

/* --- Páginas ------------------------------------------------------------ */
const paginas = [];

/* Início ----------------------------------------------------------------- */
{
  const p = {
    dir: "",
    titulo: "Início",
    desc: "Maqueta da proposta para o site da Agência360.",
  };

  paginas.push({
    dir: "",
    html: `${head(p)}${cab(p)}

<!-- O original abre com «Agência Digital Mais Premiada de Moçambique» — um
     superlativo sem prova, e uma afirmação de facto que teria de se
     sustentar. Aqui a promessa é concreta e diz a quem se dirige, à maneira
     do webdesigns.ng: o que o site faz, e porquê estes e não outros. -->
<section class="hero">
  <div class="shell">
    <span class="tag">Agência digital · Maputo</span>
    <h1>Websites que <span class="risco">trazem clientes</span>.</h1>
    <p class="hero__sub">Sites que aparecem no Google e transformam visitas em pedidos — com M-Pesa e e-Mola integrados. Para empresas moçambicanas, por quem conhece o mercado.</p>
    <div class="hero__acs">
      <a class="btn btn--cheio" href="contacto/">Pedir cotação ${seta}</a>
      <a class="btn btn--vazio" href="portfolio/">Ver trabalho</a>
    </div>
  </div>
</section>
${numeros()}

<!-- Serviços e métodos de pagamento na mesma faixa. Os pagamentos locais são
     o que quem quer vender online pergunta primeiro, e no site original
     estavam enterrados numa resposta de FAQ. -->
<div class="faixa" aria-hidden="true">
  <ul>
    ${[1, 2]
      .map(() =>
        [
          ...D.servicos.map((s) => `<li>${esc(s.titulo)}</li>`),
          ...D.pagamentos.map((p) => `<li class="faixa__pag">${esc(p)}</li>`),
        ].join(""),
      )
      .join("")}
  </ul>
</div>

<section class="sec" id="servicos">
  <div class="shell">
    ${secCab("O que fazemos", "Oito frentes, um objectivo: mais clientes.", "Trabalhamos com empresas de todas as dimensões. Cada projecto começa por perceber o negócio — o resto vem daí.")}
    ${listaServicos(p, null)}
  </div>
</section>

${blocoTrabalho(p, {
  titulo: "O que fizemos para outras empresas.",
  texto:
    "Num site branco é o trabalho que traz a cor. Estas peças são marcadores — entram aqui as imagens dos projectos reais.",
  quantos: 4,
})}
${blocoPassos()}
${blocoFinal(p, "Diga-nos o que precisa. Respondemos com prazo e valor.", "Orçamento sob consulta e sem compromisso. Conte-nos o objectivo, o prazo e o que tem em mente, e devolvemos uma proposta com âmbito e valor.")}
${blocoFaq(D.faqInicial, "O que nos costumam perguntar.")}
${rod(p)}`,
  });
}

/* Sobre ------------------------------------------------------------------ */
{
  const p = { dir: "sobre-nos", titulo: "Sobre nós", desc: "Quem é a Agência360." };
  paginas.push({
    dir: p.dir,
    html: `${head(p)}${cab(p)}
${heroPagina(p, {
  tag: "Sobre nós",
  h1: "Impulsionamos o seu crescimento digital.",
  sub: "Ajudamos empresas a crescer através de estratégias digitais orientadas para resultados.",
  crumbs: [{ t: "Início", href: "" }, { t: "Sobre nós" }],
})}
${numeros()}

<section class="sec">
  <div class="shell duas">
    <div class="rev">
      <h2 class="h2-simples">Damos vida às suas ideias.</h2>
      <p>Transformamos ideias em soluções digitais reais, combinando criatividade, estratégia e tecnologia. Desenvolvemos projectos com foco em resultados, inovação e qualidade.</p>
      <p>Trabalhamos lado a lado com empresas de todas as dimensões, oferecendo soluções personalizadas em desenvolvimento web, marketing digital, SEO, branding e gestão de redes sociais.</p>
    </div>
    <div class="rev">
      <h2 class="h2-simples">Os nossos valores.</h2>
      <p>A nossa abordagem assenta em qualidade, transparência e compromisso com os resultados. Acreditamos em relações de confiança, baseadas na comunicação clara e na entrega consistente.</p>
      <p>Trabalhamos com foco na inovação e na melhoria contínua, garantindo que cada projecto é desenvolvido com rigor e atenção ao detalhe.</p>
    </div>
  </div>
</section>

<section class="sec sec--tinta">
  <div class="shell">
    ${secCab("Equipa", "As pessoas por trás dos projectos.", "Profissionais dedicados, criativos e focados em resultados.")}
    <div class="equipa rev">
      ${D.equipa
        .map((m) => {
          const ini = m.nome
            .split(" ")
            .filter((w) => w.length > 2)
            .slice(0, 2)
            .map((w) => w[0])
            .join("");
          return `<div class="pessoa">
        <span class="pessoa__i">${esc(ini)}</span>
        <h3>${esc(m.nome)}</h3>
        <span>${esc(m.cargo)}</span>
        ${m.linkedin ? `<a href="${m.linkedin}" target="_blank" rel="noopener">LinkedIn ${seta}</a>` : ""}
      </div>`;
        })
        .join("\n      ")}
    </div>
  </div>
</section>

<section class="sec">
  <div class="shell">
    ${secCab("O que fazemos", "Oito frentes de trabalho.", "")}
    ${listaServicos(p, null)}
  </div>
</section>
${blocoFinal(p, "Vamos falar do seu projecto?", "Conte-nos o essencial e devolvemos uma proposta com prazo e valor.")}
${rod(p)}`,
  });
}

/* Serviços (hub) --------------------------------------------------------- */
{
  const p = { dir: "servicos", titulo: "Serviços", desc: "Soluções digitais completas." };
  paginas.push({
    dir: p.dir,
    html: `${head(p)}${cab(p)}
${heroPagina(p, {
  tag: "Serviços",
  h1: "Soluções digitais completas.",
  sub: "Para ajudar empresas a crescer, fortalecer marcas e alcançar mais clientes online.",
  crumbs: [{ t: "Início", href: "" }, { t: "Serviços" }],
})}

<section class="sec">
  <div class="shell">
    ${listaServicos(p, null)}
  </div>
</section>
${blocoPassos()}
${blocoTrabalho(p, { titulo: "Trabalho recente.", texto: "Marcadores à espera das imagens reais.", quantos: 4 })}
${blocoFinal(p, "Não sabe por onde começar?", "Diga-nos o objectivo do negócio e sugerimos o caminho — mesmo que não seja connosco.")}
${rod(p)}`,
  });
}

/* Páginas de serviço ----------------------------------------------------- */
D.servicos.forEach((s) => {
  const p = { dir: `servicos/${s.slug}`, titulo: s.titulo, desc: s.metaDesc };
  paginas.push({
    dir: p.dir,
    html: `${head(p)}${cab(p)}
${heroPagina(p, {
  tag: s.subtitulo || "Serviço",
  h1: s.h1,
  sub: s.curto,
  crumbs: [
    { t: "Início", href: "" },
    { t: "Serviços", href: "servicos/" },
    { t: s.titulo },
  ],
})}

<section class="sec">
  <div class="shell texto rev">
    ${s.intro.map((t) => `<p>${esc(t)}</p>`).join("\n    ")}
  </div>
</section>

<section class="sec sec--tinta">
  <div class="shell texto rev">
    <h2 class="h2-simples">${esc(s.porqueTitulo)}</h2>
    ${s.porque.map((t) => `<p>${esc(t)}</p>`).join("\n    ")}
  </div>
</section>

${blocoLista(s.listaTitulo || "", s.lista)}
${blocoPrecos(p, s.precos)}
${blocoBeneficios(s.beneficiosTitulo || "", s.beneficios)}
${s.mostrarProcesso ? blocoPassos() : ""}
${blocoFaq(s.faq)}
${blocoFinal(p, "Interessa-lhe este serviço?", "Orçamento sob consulta e sem compromisso — respondemos com âmbito, prazo e valor.")}
${rod(p)}`,
  });
});

/* Páginas por sector ----------------------------------------------------- */
D.landers.forEach((l) => {
  const p = {
    dir: `servicos/criacao-de-websites-mocambique/${l.slug}`,
    titulo: l.nav,
    desc: l.metaDesc,
  };
  paginas.push({
    dir: p.dir,
    html: `${head(p)}${cab(p)}
${heroPagina(p, {
  tag: l.kicker,
  h1: l.h1,
  sub: l.curto,
  crumbs: [
    { t: "Início", href: "" },
    { t: "Serviços", href: "servicos/" },
    { t: "Websites", href: "servicos/criacao-de-websites-mocambique/" },
    { t: l.nav },
  ],
})}

<section class="sec">
  <div class="shell texto rev">
    ${l.intro.map((t) => `<p>${esc(t)}</p>`).join("\n    ")}
  </div>
</section>

<section class="sec sec--tinta">
  <div class="shell texto rev">
    <h2 class="h2-simples">${esc(l.porqueTitulo)}</h2>
    ${l.porque.map((t) => `<p>${esc(t)}</p>`).join("\n    ")}
  </div>
</section>

${l.beneficios ? blocoBeneficios("Porquê connosco", l.beneficios) : ""}
${blocoLista(l.listaTitulo, l.lista)}
${blocoPassos()}
${blocoFaq(l.faq)}
${blocoFinal(p, "Quer um site assim para o seu negócio?", "Orçamento sob consulta e sem compromisso — respondemos com âmbito, prazo e valor.")}
${rod(p)}`,
  });
});

/* Portfólio -------------------------------------------------------------- */
{
  const p = { dir: "portfolio", titulo: "Trabalho", desc: "Projectos da Agência360." };
  paginas.push({
    dir: p.dir,
    html: `${head(p)}${cab(p)}
${heroPagina(p, {
  tag: "Trabalho",
  h1: "Soluções desenvolvidas por nós.",
  sub: "Cada projecto combina estratégia, criatividade e tecnologia para responder às necessidades de cada cliente.",
  crumbs: [{ t: "Início", href: "" }, { t: "Trabalho" }],
})}

<section class="sec">
  <div class="shell">
    <p class="aviso rev"><strong>Estas imagens são marcadores.</strong> São composições geométricas nas cores da marca, para se ver a grelha povoada — não são trabalhos reais. Substituir por 6 a 8 projectos verdadeiros com imagem, no array <code>portfolio</code> do <code>build/data.js</code>.</p>
    <div class="trabalhos trabalhos--todos rev">
      ${D.portfolio
        .map(
          (w, i) => `<a class="trab" href="#">
        <div class="trab__img"><img src="${rel(p.dir)}img/${IMAGENS[i % IMAGENS.length]}" alt="" loading="lazy"></div>
        <div class="trab__meta"><h3>${esc(w.titulo)}</h3><span>${esc(w.categoria)}</span></div>
      </a>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>
${blocoFinal(p, "O seu projecto pode ser o próximo.", "Orçamento sob consulta. Conte-nos o que precisa e devolvemos uma proposta com âmbito, prazo e valor.")}
${rod(p)}`,
  });
}

/* Contacto --------------------------------------------------------------- */
{
  const p = { dir: "contacto", titulo: "Contacto", desc: "Fale com a Agência360." };
  paginas.push({
    dir: p.dir,
    html: `${head(p)}${cab(p)}
${heroPagina(p, {
  tag: "Contacto",
  h1: "Vamos conversar.",
  sub: "Tem um projecto em mente? Diga-nos o essencial e devolvemos uma proposta concreta.",
  crumbs: [{ t: "Início", href: "" }, { t: "Contacto" }],
})}

<section class="sec">
  <div class="shell contacto rev">
    <div>
      <h2 class="h2-simples">Onde nos encontra.</h2>
      <ul class="contactos">
        <li><span class="contactos__i">${ico("envelope")}</span><a href="mailto:${site.email}">${esc(site.email)}</a></li>
        <li><span class="contactos__i">${ico("phone-alt")}</span><a href="tel:${site.telefoneHref}">${esc(site.telefone)}</a> · ${esc(site.telefoneAlt)}</li>
        <li><span class="contactos__i">${ico("map-marker-alt")}</span>${esc(site.morada)}, ${esc(site.cidade)}</li>
        <li><span class="contactos__i">${ico("instagram")}</span><a href="${site.instagram}" target="_blank" rel="noopener">@agencia360.mz</a></li>
      </ul>
      <p class="nota">Respondemos em dias úteis. Para pedidos urgentes, o WhatsApp é o caminho mais rápido.</p>
    </div>

    <form id="form" data-wa="${site.whatsapp}">
      <label class="campo"><span>Nome *</span><input name="nome" required autocomplete="name" placeholder="O seu nome"></label>
      <label class="campo"><span>Empresa</span><input name="empresa" autocomplete="organization" placeholder="Nome da empresa"></label>
      <label class="campo"><span>E-mail *</span><input type="email" name="email" required autocomplete="email" placeholder="nome@empresa.co.mz"></label>
      <label class="campo"><span>Serviço</span><select name="servico"><option value="">Seleccionar…</option>${D.servicos.map((s) => `<option>${esc(s.titulo)}</option>`).join("")}<option>Outro</option></select></label>
      <label class="campo"><span>Mensagem *</span><textarea name="mensagem" rows="5" required placeholder="Objectivo, prazo e orçamento previsto."></textarea></label>
      <button class="btn btn--cheio" type="submit">Enviar ${seta}</button>
      <p class="nota" id="form-nota" aria-live="polite">O formulário abre o WhatsApp com o pedido já escrito.</p>
    </form>
  </div>
</section>
${blocoFaq(D.faqInicial.slice(0, 6), "Antes de nos escrever.")}
${rod(p)}`,
  });
}

/* Legais ----------------------------------------------------------------- */
D.legais.forEach((l) => {
  const p = { dir: l.slug, titulo: l.titulo, desc: l.metaDesc };
  paginas.push({
    dir: p.dir,
    html: `${head(p)}${cab(p)}
${heroPagina(p, {
  tag: "Legal",
  h1: l.titulo + ".",
  crumbs: [{ t: "Início", href: "" }, { t: l.titulo }],
})}

<section class="sec">
  <div class="shell texto texto--legal rev">
    ${l.seccoes
      .map(
        ([t, d], i) =>
          `<h2 class="h3-simples">${i + 1}. ${esc(t)}</h2>\n    <p>${esc(d)}</p>`,
      )
      .join("\n    ")}
  </div>
</section>
${rod(p)}`,
  });
});

/* --- Escrita ------------------------------------------------------------ */
let n = 0;
paginas.forEach((pg) => {
  const dest = path.join(RAIZ, pg.dir);
  fs.mkdirSync(dest, { recursive: true });
  fs.writeFileSync(
    path.join(dest, "index.html"),
    pg.html.replace(/\n{3,}/g, "\n\n"),
    "utf8",
  );
  n++;
});

console.log(`${n} páginas da maqueta escritas em proposta/.`);
