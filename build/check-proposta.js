/* Verifica a maqueta: ligações internas, meta e um só H1 por página.
   Corre com:  node build/check-proposta.js                                */

const fs = require("fs");
const path = require("path");

const RAIZ = path.join(__dirname, "..", "proposta");
const problemas = [];
let paginas = 0;
let ligacoes = 0;

function listar(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listar(p));
    else if (e.name === "index.html") out.push(p);
  }
  return out;
}

for (const ficheiro of listar(RAIZ)) {
  paginas++;
  const rp = path.relative(RAIZ, ficheiro).replace(/\\/g, "/");
  const html = fs.readFileSync(ficheiro, "utf8");
  const base = path.dirname(ficheiro);

  if (!/<title>[^<]+<\/title>/.test(html)) problemas.push(`${rp}: sem <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html))
    problemas.push(`${rp}: sem meta description`);
  if (!/<meta name="robots" content="noindex/.test(html))
    problemas.push(`${rp}: SEM NOINDEX — a maqueta não pode ser indexada`);

  const h1 = html.match(/<h1[\s>]/g) || [];
  if (h1.length !== 1) problemas.push(`${rp}: ${h1.length} <h1> (deve ser 1)`);

  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const ref = m[1];
    if (/^(https?:|mailto:|tel:|#|data:)/.test(ref) || !ref || ref.startsWith("//"))
      continue;
    ligacoes++;
    let alvo = path.resolve(base, ref);
    if (!path.extname(alvo)) alvo = path.join(alvo, "index.html");
    if (!fs.existsSync(alvo)) problemas.push(`${rp}: ligação partida -> ${ref}`);
  }
}

console.log(`${paginas} páginas, ${ligacoes} ligações internas verificadas.`);
if (problemas.length) {
  console.log(`\n${problemas.length} problema(s):`);
  problemas.forEach((p) => console.log("  " + p));
  process.exit(1);
}
console.log("Sem problemas.");
