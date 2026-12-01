import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pool } from "../server/db";

const artifacts = path.resolve("generated-artifacts");
const dir = await mkdtemp(path.join(artifacts, "node-package-test-"));
execFileSync("unzip", ["-q", path.join(artifacts, "elo-colab-node-postgresql.zip"), "-d", dir]);
const sums = (await readFile(path.join(dir, "SHA256SUMS.txt"), "utf8")).trim().split("\n");
for (const line of sums) {
  const [hash, filename] = line.split("  ");
  assert.equal(createHash("sha256").update(await readFile(path.join(dir, filename))).digest("hex"), hash);
}
const listener = createServer();
listener.listen(0, "127.0.0.1");
await once(listener, "listening");
const address = listener.address();
assert(address && typeof address !== "string");
await new Promise<void>((resolve) => listener.close(() => resolve()));
const node = spawn(process.execPath, ["dist/index.cjs"], {
  cwd: dir, env: { ...process.env, NODE_ENV: "production", PORT: String(address.port) }, stdio: "pipe",
});
let log = "";
node.stderr.on("data", (chunk) => { log += chunk.toString(); });
node.stdout.on("data", (chunk) => { log += chunk.toString(); });
const base = `http://127.0.0.1:${address.port}`;
let id: number | undefined;
try {
  let ready = false;
  for (let attempt = 0; attempt < 80; attempt++) {
    try { await fetch(base); ready = true; break; } catch {
      if (node.exitCode !== null) throw new Error(`Servidor exportado não iniciou: ${log}`);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  assert(ready, "Servidor exportado não respondeu a tempo.");
  const response = await fetch(base);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /ELO CoLab/);
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
    assert.equal((await fetch(base + url)).status, 200, url);
  }
  const invalid = await fetch(`${base}/api/leads`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: "{}",
  });
  assert.equal(invalid.status, 400);
  const valid = await fetch(`${base}/api/leads`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Teste Exportacao Node", phone: "11999990000", specialty: "Teste sintético", interest: "Locação por hora" }),
  });
  assert.equal(valid.status, 201);
  id = (await valid.json()).id;
  assert.equal(typeof id, "number");
  const result = await pool.query("SELECT name FROM inquiries WHERE id = $1", [id]);
  assert.equal(result.rows[0].name, "Teste Exportacao Node");
  await writeFile(path.join(artifacts, "VALIDACAO-NODE.txt"), [
    `ELO CoLab — teste do pacote Node extraído — ${new Date().toISOString()}`,
    `APROVADO: integridade SHA-256 de ${sums.length} arquivos.`,
    "APROVADO: servidor de produção exportado iniciou e respondeu HTTP 200.",
    "APROVADO: referências HTML e fontes locais acessíveis.",
    "APROVADO: a API preservada rejeitou cadastro inválido e gravou um pedido de teste no PostgreSQL.",
    "O registro sintético foi removido. O plano de destino ainda precisa ser configurado e testado.",
  ].join("\n"));
  console.log("Pacote Node extraído: integridade, servidor, arquivos e PostgreSQL aprovados.");
} finally {
  if (id !== undefined) await pool.query("DELETE FROM inquiries WHERE id = $1 AND name = $2", [id, "Teste Exportacao Node"]);
  const exit = once(node, "exit");
  node.kill();
  await exit;
  await pool.end();
  await rm(dir, { recursive: true, force: true });
}
