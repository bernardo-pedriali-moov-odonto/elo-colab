import assert from "node:assert/strict";
import { createServer, type ServerResponse } from "node:http";
import { spawn, execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { once } from "node:events";
import { mkdtemp, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const artifacts = path.resolve("generated-artifacts");
const zip = path.join(artifacts, "elo-colab-site-estatico.zip");
const extracted = await mkdtemp(path.join(artifacts, "hosting-test-"));
if (process.platform === "win32") {
  execFileSync("powershell", [
    "-NoProfile",
    "-Command",
    "Add-Type -AssemblyName System.IO.Compression.FileSystem; [System.IO.Compression.ZipFile]::ExtractToDirectory($env:ELO_ZIP_SRC, $env:ELO_ZIP_DST)",
  ], {
    stdio: "inherit",
    env: { ...process.env, ELO_ZIP_SRC: zip, ELO_ZIP_DST: extracted },
  });
} else {
  execFileSync("unzip", ["-q", zip, "-d", extracted]);
}
const publicDir = path.join(extracted, "site-publico");
const colabDir = path.join(publicDir, "colab");
const checks: string[] = [];
const mark = (message: string) => { checks.push(message); console.log(`OK: ${message}`); };

const mime: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};
const server = createServer(async (request, response: ServerResponse) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
    let filename = path.resolve(publicDir, `.${pathname}`);
    if (!filename.startsWith(`${publicDir}${path.sep}`) && filename !== publicDir) {
      response.writeHead(403).end();
      return;
    }
    let file = await stat(filename);
    if (file.isDirectory()) {
      filename = path.join(filename, "index.html");
      file = await stat(filename);
    }
    if (!file.isFile()) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { "Content-Type": mime[path.extname(filename)] ?? "application/octet-stream" });
    response.end(await readFile(filename));
  } catch {
    response.writeHead(404).end();
  }
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
const address = server.address();
assert(address && typeof address !== "string");
const base = `http://127.0.0.1:${address.port}`;
const checksums = (await readFile(path.join(extracted, "SHA256SUMS.txt"), "utf8")).trim().split("\n");

try {
  for (const line of checksums) {
    const [hash, filename] = line.split("  ");
    assert(filename && !path.isAbsolute(filename) && !filename.split("/").includes(".."));
    assert.equal(createHash("sha256").update(await readFile(path.join(extracted, filename))).digest("hex"), hash, filename);
  }
  mark(`Integridade SHA-256 de ${checksums.length} arquivos do ZIP`);

  const rootFiles = await readdir(publicDir);
  assert.deepEqual(rootFiles, ["colab"], "site-publico deve conter apenas a pasta colab/");

  const index = await fetch(`${base}/colab/`);
  assert.equal(index.status, 200);
  const indexNoSlash = await fetch(`${base}/colab`);
  assert.equal(indexNoSlash.status, 200);
  const html = await index.text();
  assert.match(html, /ELO CoLab/);
  assert.doesNotMatch(html, /fonts\.googleapis|replit|\/src\/main|\/@vite/i);
  const referencedUrls = [...html.matchAll(/(?:src|href)="(\/[^"]+)"/g)].map(([, url]) => url);
  assert(referencedUrls.length > 0, "HTML deve referenciar recursos em /colab/");
  for (const url of referencedUrls) {
    assert(url.startsWith("/colab/"), `URL fora do prefixo /colab/: ${url}`);
    assert.equal((await fetch(base + url)).status, 200, url);
  }
  assert.match(html, /property="og:image" content="\/colab\/brand\/logo-elo-colab-vertical\.jpg"/);
  mark("Página principal em /colab/ e recursos referenciados carregam sem Replit ou fontes externas");

  for (const directory of ["images", "brand", "fonts"]) {
    for (const filename of await readdir(path.join(colabDir, directory))) {
      const response = await fetch(`${base}/colab/${directory}/${filename}`);
      assert.equal(response.status, 200, `${directory}/${filename}`);
      assert((await response.arrayBuffer()).byteLength > 0);
    }
  }
  const css = await readFile(path.join(colabDir, "fonts/fonts.css"), "utf8");
  assert.doesNotMatch(css, /https?:/);
  for (const [, url] of css.matchAll(/url\(([^)]+)\)/g)) {
    assert.equal((await fetch(new URL(url.replaceAll("'", "").replaceAll('"', ""), `${base}/colab/fonts/fonts.css`))).status, 200, url);
  }
  mark("Todas as imagens, logos e fontes locais estão incluídas e acessíveis em /colab/");

  const assetsDir = path.join(colabDir, "assets");
  const jsFiles = (await readdir(assetsDir)).filter((filename) => filename.endsWith(".js"));
  const scripts = (await Promise.all(jsFiles.map((filename) => readFile(path.join(assetsDir, filename), "utf8")))).join("\n");
  assert.match(scripts, /5511998884465/);
  assert.match(scripts, /instagram\.com\/clinicaelo\.colab/);
  assert.doesNotMatch(scripts, /\/api\/leads|\/api\/inquiries|\/api\/leads\.php|VITE_LEADS_ENDPOINT/);
  assert.doesNotMatch(scripts, /replit\.dev|replit\.app|localhost:5000|\/@vite\/client/);
  mark("Links oficiais de contato estão no build e nenhum formulário/API inativo foi incluído");

  const files = await readdir(colabDir);
  assert(files.includes(".htaccess"));
  assert(files.includes("404.html"));
  const htaccess = await readFile(path.join(colabDir, ".htaccess"), "utf8");
  assert.match(htaccess, /RewriteBase \/colab\//);
  assert(!files.includes("api"));
  assert(!files.includes("elo-private"));
  const forbidden = await readdir(publicDir, { recursive: true });
  assert(!forbidden.some((filename) => /\.(php|env|jsonl?)$/i.test(String(filename))));
  assert(!forbidden.some((filename) => /(^|\/)(node_modules|elo-private)(\/|$)/i.test(String(filename))));
  mark("Pacote estático não contém PHP, banco de dados, arquivos privados ou segredos");

  const guide = await readFile(path.join(extracted, "LEIA-ME-INSTALACAO.md"), "utf8");
  assert.match(guide, /não precisa de PHP, Node\.js, PostgreSQL/);
  assert.match(guide, /não muda registros de e-mail \(MX\)/);
  await writeFile(path.join(artifacts, "VALIDACAO-HOSPEDAGEM.txt"), [
    "ELO CoLab — validação do pacote estático para hospedagem",
    `Data: ${new Date().toISOString()}`,
    ...checks.map((check) => `APROVADO: ${check}`),
    "",
    "Ambiente: arquivos extraídos do ZIP servidos por HTTP local no Node.js.",
    "Apache/LiteSpeed, Nginx, painel e DNS do provedor final ainda precisam de conferência.",
    "O pacote não contém banco de dados, registros, segredos ou uma função de formulário.",
  ].join("\n"));
  console.log("Pacote estático extraído e verificado com sucesso.");
} finally {
  const stopped = once(server, "close");
  server.close();
  await stopped;
  await rm(extracted, { recursive: true, force: true });
}
