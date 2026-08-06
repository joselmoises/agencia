/* =========================================================================
   Gera as imagens de marcador da maqueta, em SVG.

   PORQUÊ: a secção de trabalho com rectângulos cinzentos vazios não deixa
   julgar o layout — e num site de fundo branco é a única coisa que traz cor
   à página. Estas peças são composições geométricas abstractas nas cores da
   marca, para se ver a grelha povoada.

   NÃO SÃO TRABALHOS REAIS e não se parecem com nenhum: são formas, não
   capturas de sites de clientes inventados. Cada cartão continua legendado
   com «Projecto por publicar». Saem todas quando entrarem as imagens
   verdadeiras — apagar a pasta proposta/img/ e o array `trabalhos`.

   Corre com:  node build/imagens-proposta.js
   ========================================================================= */

const fs = require("fs");
const path = require("path");

const DESTINO = path.join(__dirname, "..", "proposta", "img");
fs.mkdirSync(DESTINO, { recursive: true });

/* Paleta da marca. O vermelho e o navy são os do site; os restantes vêm dos
   círculos dos ícones de serviço do original. */
const P = {
  vermelho: "#db3647",
  navy: "#182951",
  tinta: "#0e0f20",
  roxo: "#9d6fff",
  ciano: "#00b9c5",
  amarelo: "#e4b500",
  verde: "#297a75",
  ardosia: "#343657",
  papel: "#f7f8fc",
};

/** Envolve o conteúdo num SVG com fundo e grão subtil. */
function svg(w, h, fundo, dentro) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Composição gráfica de marcador">
  <defs>
    <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3"/><feColorMatrix type="saturate" values="0"/></filter>
    <clipPath id="c"><rect width="${w}" height="${h}"/></clipPath>
  </defs>
  <g clip-path="url(#c)">
    <rect width="${w}" height="${h}" fill="${fundo}"/>
    ${dentro}
    <rect width="${w}" height="${h}" filter="url(#g)" opacity=".05"/>
  </g>
</svg>
`;
}

/* Cada peça é uma composição diferente, para a grelha não parecer repetida. */
const PECAS = [
  {
    nome: "trabalho-1",
    w: 900,
    h: 1125,
    fundo: P.navy,
    dentro: `
    <circle cx="640" cy="330" r="290" fill="${P.vermelho}" opacity=".92"/>
    <circle cx="640" cy="330" r="290" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>
    <path d="M0 760 H900" stroke="#fff" stroke-opacity=".18" stroke-width="2"/>
    <path d="M0 830 H900" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>
    <rect x="90" y="880" width="330" height="14" rx="7" fill="#fff" opacity=".85"/>
    <rect x="90" y="920" width="200" height="14" rx="7" fill="#fff" opacity=".45"/>
    <rect x="90" y="120" width="16" height="380" fill="${P.amarelo}"/>`,
  },
  {
    nome: "trabalho-2",
    w: 1200,
    h: 900,
    fundo: P.papel,
    dentro: `
    <rect x="0" y="0" width="600" height="900" fill="${P.roxo}" opacity=".9"/>
    <circle cx="600" cy="450" r="230" fill="${P.tinta}"/>
    <circle cx="600" cy="450" r="120" fill="${P.papel}"/>
    <rect x="700" y="200" width="380" height="18" rx="9" fill="${P.tinta}" opacity=".8"/>
    <rect x="700" y="240" width="260" height="18" rx="9" fill="${P.tinta}" opacity=".35"/>
    <rect x="700" y="640" width="300" height="60" rx="30" fill="${P.vermelho}"/>`,
  },
  {
    nome: "trabalho-3",
    w: 1200,
    h: 900,
    fundo: P.tinta,
    dentro: `
    <g stroke="${P.ciano}" stroke-width="2" fill="none" opacity=".55">
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="880" cy="450" r="${60 + i * 42}"/>`).join("\n      ")}
    </g>
    <rect x="0" y="0" width="360" height="900" fill="${P.ciano}" opacity=".95"/>
    <rect x="70" y="120" width="220" height="16" rx="8" fill="${P.tinta}" opacity=".8"/>
    <rect x="70" y="158" width="150" height="16" rx="8" fill="${P.tinta}" opacity=".45"/>
    <circle cx="180" cy="740" r="56" fill="${P.tinta}"/>`,
  },
  {
    nome: "trabalho-4",
    w: 900,
    h: 1125,
    fundo: P.papel,
    dentro: `
    <rect x="0" y="0" width="900" height="560" fill="${P.verde}"/>
    <path d="M0 560 L450 300 L900 560 Z" fill="${P.amarelo}" opacity=".95"/>
    <circle cx="450" cy="820" r="180" fill="none" stroke="${P.tinta}" stroke-width="18"/>
    <circle cx="450" cy="820" r="60" fill="${P.vermelho}"/>
    <rect x="120" y="1040" width="300" height="12" rx="6" fill="${P.tinta}" opacity=".5"/>`,
  },
  {
    nome: "trabalho-5",
    w: 1200,
    h: 900,
    fundo: P.ardosia,
    dentro: `
    <g fill="#fff" opacity=".9">
      <rect x="80" y="120" width="440" height="120" rx="8"/>
      <rect x="80" y="270" width="300" height="120" rx="8" opacity=".55"/>
      <rect x="80" y="420" width="380" height="120" rx="8" opacity=".3"/>
    </g>
    <circle cx="900" cy="330" r="210" fill="${P.vermelho}"/>
    <circle cx="900" cy="330" r="210" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
    <rect x="80" y="700" width="1040" height="2" fill="#fff" opacity=".2"/>
    <rect x="80" y="750" width="240" height="60" rx="30" fill="#fff"/>`,
  },
  {
    nome: "trabalho-6",
    w: 1200,
    h: 900,
    fundo: P.vermelho,
    dentro: `
    <g stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none">
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${-200 + i * 190} 900 L${200 + i * 190} 0"/>`).join("\n      ")}
    </g>
    <rect x="140" y="230" width="920" height="440" rx="10" fill="${P.tinta}"/>
    <rect x="200" y="300" width="420" height="20" rx="10" fill="#fff" opacity=".9"/>
    <rect x="200" y="346" width="300" height="20" rx="10" fill="#fff" opacity=".45"/>
    <rect x="200" y="520" width="180" height="52" rx="26" fill="${P.amarelo}"/>`,
  },
];

/* Imagem larga para o topo das páginas internas */
PECAS.push({
  nome: "faixa-interna",
  w: 1600,
  h: 500,
  fundo: P.papel,
  dentro: `
  <circle cx="270" cy="250" r="200" fill="${P.vermelho}" opacity=".9"/>
  <circle cx="560" cy="250" r="200" fill="${P.navy}" opacity=".85"/>
  <circle cx="850" cy="250" r="200" fill="${P.ciano}" opacity=".8"/>
  <circle cx="1140" cy="250" r="200" fill="${P.amarelo}" opacity=".85"/>
  <circle cx="1430" cy="250" r="200" fill="${P.roxo}" opacity=".8"/>`,
});

let n = 0;
for (const p of PECAS) {
  fs.writeFileSync(
    path.join(DESTINO, p.nome + ".svg"),
    svg(p.w, p.h, p.fundo, p.dentro),
    "utf8",
  );
  n++;
}

console.log(`${n} imagens de marcador escritas em proposta/img/.`);
