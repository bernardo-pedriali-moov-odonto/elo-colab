import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createServer } from "node:net";
import { once } from "node:events";
import { mkdtemp, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const artifacts = path.resolve("generated-artifacts");
const extracted = await mkdtemp(path.join(artifacts, "hosting-test-"));
execFileSync("unzip", ["-q", path.join(artifacts, "elo-colab-hospedagem-php.zip"), "-d", extracted]);
const publicDir = path.join(extracted, "site-publico");
const privateDir = path.join(extracted, "elo-private");
const checks: string[] = [];
const mark = (message: string) => { checks.push(message); console.log(`OK: ${message}`); };
const probe = createServer();
probe.listen(0, "127.0.0.1");
await once(probe, "listening");
const address = probe.address();
assert(address && typeof address !== "string");
const port = address.port;
await new Promise<void>((resolve) => probe.close(() => resolve()));
const php = spawn("php", ["-S", `127.0.0.1:${port}`, "-t", publicDir], { stdio: "pipe" });
let log = "";
php.stderr.on("data", (chunk) => { log += chunk.toString(); });
const base = `http://127.0.0.1:${port}`;
const endpoint = `${base}/api/leads.php`;
const valid = {
  name: "Teste Automatizado",
  phone: "(11) 99999-0000",
  specialty: "Teste de transferência",
  interest: "Locação por hora",
};
const send = (body: unknown, headers: Record<string, string> = {}) => fetch(endpoint, {
  method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body),
});

try {
  for (let attempt = 0; attempt < 80; attempt++) {
    try { await fetch(base); break; } catch {
      if (php.exitCode !== null) throw new Error(`PHP não iniciou: ${log}`);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  const sums = (await readFile(path.join(extracted, "SHA256SUMS.txt"), "utf8")).trim().split("\n");
  for (const line of sums) {
    const [hash, filename] = line.split("  ");
    const content = await readFile(path.join(extracted, filename));
    assert.equal(createHash("sha256").update(content).digest("hex"), hash, filename);
  }
  mark(`Integridade SHA-256 de ${sums.length} arquivos extraídos do ZIP`);
  const index = await fetch(base);
  assert.equal(index.status, 200);
  const html = await index.text();
  assert.match(html, /ELO CoLab/);
  assert.doesNotMatch(html, /fonts\.googleapis|replit|\/src\/main|\/@vite/i);
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
    assert.equal((await fetch(base + url)).status, 200, url);
  }
  mark("Página compilada e referências iniciais acessíveis sem recursos do Replit");
  for (const directory of ["images", "brand", "fonts"]) {
    for (const filename of await readdir(path.join(publicDir, directory))) {
      const response = await fetch(`${base}/${directory}/${filename}`);
      assert.equal(response.status, 200, `${directory}/${filename}`);
      assert((await response.arrayBuffer()).byteLength > 0);
    }
  }
  const css = await readFile(path.join(publicDir, "fonts/fonts.css"), "utf8");
  assert.doesNotMatch(css, /https?:/);
  for (const [, url] of css.matchAll(/url\(([^)]+)\)/g)) {
    assert.equal((await fetch(base + url)).status, 200, url);
  }
  mark("Todas as imagens, marcas, fontes locais e licenças presentes");
  const jsFiles = (await readdir(path.join(publicDir, "assets"))).filter((f) => f.endsWith(".js"));
  const scripts = (await Promise.all(jsFiles.map((f) => readFile(path.join(publicDir, "assets", f), "utf8")))).join("\n");
  assert.match(scripts, /\/api\/leads\.php/);
  assert.match(scripts, /5511974645055/);
  assert.match(scripts, /instagram\.com\/clinicaelo\.colab/);
  assert.doesNotMatch(scripts, /replit\.dev|replit\.app|localhost:5000|\/@vite\/client/);
  mark("Formulário compilado para PHP; WhatsApp e Instagram oficiais preservados");
  assert.equal((await fetch(endpoint)).status, 405);
  assert.equal((await send(valid, { "Content-Type": "text/plain" })).status, 415);
  assert.equal((await send(valid, { Origin: "https://exemplo-nao-autorizado.invalid" })).status, 403);
  const malformed = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{invalid" });
  assert.equal(malformed.status, 400);
  for (const value of [
    null, [], {}, { ...valid, name: "Ana" }, { ...valid, name: "a".repeat(151) },
    { ...valid, phone: "20999990000" }, { ...valid, phone: [] },
    { ...valid, specialty: "a".repeat(151) }, { ...valid, interest: "Inválido" },
  ]) assert.equal((await send(value)).status, 400, JSON.stringify(value));
  assert.equal((await send({ ...valid, specialty: "a".repeat(17000) })).status, 413);
  mark("Validação de campos, método, JSON, origem e tamanho de requisição");
  // Missing storage must fail explicitly, never produce a false success.
  await rename(path.join(privateDir, "data"), path.join(privateDir, "data-disabled"));
  try { assert.equal((await send(valid)).status, 503); }
  finally { await rename(path.join(privateDir, "data-disabled"), path.join(privateDir, "data")); }
  mark("Falha de armazenamento não exibe confirmação de sucesso");
  const first = await send(valid);
  assert.equal(first.status, 201);
  const result = await first.json();
  assert.match(result.id, /^[a-f0-9]{32}$/);
  assert.equal(result.name, undefined);
  assert.equal(result.phone, undefined);
  assert(result.message);
  assert.equal(first.headers.get("cache-control"), "no-store");
  const interests = [
    "Locação por período", "Consultório + Laboratório Digital",
    "Conhecer o espaço e programa de vantagens",
  ];
  for (const interest of interests) assert.equal((await send({ ...valid, interest })).status, 201);
  const concurrent = await Promise.all(Array.from({ length: 6 }, () => send(valid)));
  assert(concurrent.every((response) => response.status === 201));
  assert.equal((await send(valid)).status, 429);
  const dataFiles = await readdir(path.join(privateDir, "data"));
  const leadFile = dataFiles.find((filename) => /^leads-.*\.jsonl$/.test(filename));
  assert(leadFile);
  const rows = (await readFile(path.join(privateDir, "data", leadFile), "utf8")).trim().split("\n").map((line) => JSON.parse(line));
  assert.equal(rows.length, 10);
  assert.equal(new Set(rows.map((row) => row.id)).size, 10);
  assert(rows.every((row) => row.phone === "11999990000"));
  assert(rows.some((row) => row.interest === interests[2]));
  mark("Gravação real de 10 pedidos, IDs únicos, normalização e limite de envios");
  for (const target of ["/elo-private/contract.json", "/elo-private/receiver.php", `/elo-private/data/${leadFile}`]) {
    assert.equal((await fetch(base + target)).status, 404);
  }
  mark("Cadastros e processamento privado inacessíveis pela raiz pública");
  await writeFile(path.join(artifacts, "VALIDACAO-HOSPEDAGEM.txt"), [
    "ELO CoLab — validação do ZIP para hospedagem PHP",
    `Data: ${new Date().toISOString()}`,
    ...checks.map((check) => `APROVADO: ${check}`),
    "",
    "Ambiente: PHP CLI, servidor HTTP de teste; arquivos extraídos do ZIP.",
    "Apache/LiteSpeed/Nginx e permissões do provedor final ainda exigem conferência.",
    "Os cadastros sintéticos foram removidos com o diretório temporário de teste.",
  ].join("\n"));
} finally {
  const stopped = once(php, "exit");
  php.kill();
  await stopped;
  await rm(extracted, { recursive: true, force: true });
}
