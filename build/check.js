/* Verifica a integridade do site gerado:
   - todos os href/src internos apontam para ficheiros que existem
   - cada página tem <title>, meta description, canonical e um só <h1>
   Corre com:  node build/check.js                                        */

const fs = require("fs");
const path = require("path");

const RAIZ = path.join(__dirname, "..");
const problemas = [];
let paginas = 0;
let ligacoes = 0;

function listarHtml(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    // `proposta` é a maqueta: tem regras próprias (noindex, sem canonical)
    // e o seu próprio verificador, o check-proposta.js.
    if (
      e.name === "build" ||
      e.name === "proposta" ||
      e.name === "node_modules" ||
      e.name.startsWith(".")
    )
      continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listarHtml(p));
    else if (e.name === "index.html") out.push(p);
  }
  return out;
}

for (const ficheiro of listarHtml(RAIZ)) {
  paginas++;
  const relPagina = path.relative(RAIZ, ficheiro).replace(/\\/g, "/");
  const html = fs.readFileSync(ficheiro, "utf8");
  const base = path.dirname(ficheiro);

  // --- meta obrigatória ---
  if (!/<title>[^<]+<\/title>/.test(html))
    problemas.push(`${relPagina}: sem <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html))
    problemas.push(`${relPagina}: sem meta description`);
  if (!/<link rel="canonical"/.test(html))
    problemas.push(`${relPagina}: sem canonical`);

  const h1 = html.match(/<h1[\s>]/g) || [];
  if (h1.length !== 1)
    problemas.push(`${relPagina}: ${h1.length} elementos <h1> (deve ser 1)`);

  // --- ligações e recursos internos ---
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (
      /^(https?:|mailto:|tel:|#|data:)/.test(ref) ||
      ref === "" ||
      ref.startsWith("//")
    )
      continue;
    ligacoes++;
    let alvo = path.resolve(base, ref);
    if (!path.extname(alvo)) alvo = path.join(alvo, "index.html");
    if (!fs.existsSync(alvo))
      problemas.push(`${relPagina}: ligação partida -> ${ref}`);
  }
}

console.log(`${paginas} páginas, ${ligacoes} ligações internas verificadas.`);
if (problemas.length) {
  console.log(`\n${problemas.length} problema(s):`);
  problemas.forEach((p) => console.log("  " + p));
  process.exit(1);
}
console.log("Sem problemas.");
