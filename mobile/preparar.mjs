// Copia o site para mobile/www e adapta para o Android. O index.html da raiz continua sendo o original.
import { readFile, writeFile, mkdir, rm, cp, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.join(aqui, "..");
const www = path.join(aqui, "www");
const fontes = path.join(aqui, "fontes");
const existe = p => access(p).then(() => true, () => false);

function trocar(txt, de, para, nome) {
  const partes = txt.split(de);
  if (partes.length !== 2) throw new Error(`Ajuste "${nome}": esperava 1 ocorrência no index.html, achei ${partes.length - 1}.`);
  return partes.join(para);
}

let html = (await readFile(path.join(raiz, "index.html"), "utf8")).replace(/\r\n/g, "\n");

// Fontes dentro do app, para funcionar sem internet. Baixadas uma vez e guardadas em mobile/fontes.
const m = html.match(/<link rel="stylesheet" href="(https:\/\/fonts\.googleapis\.com\/[^"]+)">/);
if (!m) throw new Error("Link das fontes não encontrado no index.html.");
const url = m[1].replace(/&amp;/g, "&");
const origem = path.join(fontes, "origem.txt");
if (!(await existe(origem)) || (await readFile(origem, "utf8")) !== url) {
  await rm(fontes, { recursive: true, force: true });
  await mkdir(fontes, { recursive: true });
  const baixar = async u => {
    const r = await fetch(u, { headers: { "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36" } });
    if (!r.ok) throw new Error(`${r.status} ao baixar ${u}`);
    return r;
  };
  let css = await (await baixar(url)).text();
  const links = [...new Set([...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(x => x[1]))];
  await Promise.all(links.map(async (l, i) => {
    const nome = `f${i}.woff2`;
    await writeFile(path.join(fontes, nome), Buffer.from(await (await baixar(l)).arrayBuffer()));
    css = css.replaceAll(l, nome);
  }));
  await writeFile(path.join(fontes, "fontes.css"), css);
  await writeFile(origem, url);
}

html = trocar(html, m[0], '<link rel="stylesheet" href="fontes/fontes.css">', "fontes");
html = html.replace(/<link rel="preconnect"[^>]*>\n/g, "").replace(/<link rel="manifest"[^>]*>\n/, "");
// Sem link de doação externo: a Play Store exige o sistema de pagamento dela dentro do app.
html = trocar(html, 'const SUPPORT_URL = "https://r4ndom-28.itch.io/mural-de-estudos";', 'const SUPPORT_URL = "";', "apoio");
// Service worker não é usado: os arquivos já estão dentro do app.
html = trocar(html, "\ninitPWA();\n", "\n", "PWA");
html = trocar(html, 't(location.protocol === "file:" ? "savedPC" : "savedBrowser")', 't("saved")', "status");
html = trocar(html, 't("drawerLocal")', "window.muralAviso(lang)", "aviso");
html = trocar(html, "</head>", '<script src="capacitor.js"></script>\n<script src="nativo.js"></script>\n</head>', "scripts");

await rm(www, { recursive: true, force: true });
await mkdir(www, { recursive: true });
await writeFile(path.join(www, "index.html"), html);
await cp(path.join(raiz, "icons"), path.join(www, "icons"), { recursive: true });
await cp(fontes, path.join(www, "fontes"), { recursive: true, filter: f => !f.endsWith("origem.txt") });
await cp(path.join(aqui, "nativo.js"), path.join(www, "nativo.js"));
await cp(path.join(aqui, "node_modules/@capacitor/core/dist/capacitor.js"), path.join(www, "capacitor.js"));
console.log("www pronto.");
