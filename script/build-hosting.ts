import { build } from "vite";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { leadInterests, validDdds } from "../shared/leads";

const root = path.resolve("generated-artifacts");
const output = path.join(root, "elo-colab-hospedagem");
const publicDir = path.join(output, "site-publico");
const privateDir = path.join(output, "elo-private");
const zip = path.join(root, "elo-colab-hospedagem-php.zip");
await mkdir(root, { recursive: true });
await rm(output, { recursive: true, force: true });
await rm(zip, { force: true });
await mkdir(privateDir, { recursive: true });
process.env.NODE_ENV = "production";
await build({
  mode: "production",
  define: { "import.meta.env.VITE_LEADS_ENDPOINT": JSON.stringify("/api/leads.php") },
  build: { outDir: publicDir, emptyOutDir: true, sourcemap: false },
});
await mkdir(path.join(publicDir, "api"), { recursive: true });
await cp("hosting/php/leads.php", path.join(publicDir, "api/leads.php"));
await cp("hosting/php/receiver.php", path.join(privateDir, "receiver.php"));
await cp("hosting/php/public.htaccess", path.join(publicDir, ".htaccess"));
await cp("hosting/php/private.htaccess", path.join(privateDir, ".htaccess"));
await mkdir(path.join(privateDir, "data"), { recursive: true, mode: 0o700 });
await writeFile(path.join(privateDir, "data/.keep"), "");
await writeFile(path.join(privateDir, "contract.json"), JSON.stringify({
  validDdds: [...validDdds], interests: leadInterests,
}, null, 2) + "\n");
await cp("hosting/INSTALACAO.md", path.join(output, "LEIA-ME-INSTALACAO.md"));

const manifest: Record<string, string> = {};
async function walk(directory: string) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) await walk(filename);
    else {
      const content = await readFile(filename);
      const relative = path.relative(output, filename).split(path.sep).join("/");
      manifest[relative] = createHash("sha256").update(content).digest("hex");
      // The deployment bundle must never contain development hooks or credentials.
      if (/\.(js|css|html)$/.test(filename) &&
        /replit\.dev|replit\.app|\/@vite\/client|replit-dev-banner|replit-cartographer/.test(content.toString())) {
        throw new Error(`Dependência de desenvolvimento encontrada em ${relative}.`);
      }
    }
  }
}
await walk(output);
await writeFile(path.join(output, "SHA256SUMS.txt"), Object.entries(manifest)
  .map(([filename, hash]) => `${hash}  ${filename}`).join("\n") + "\n");
execFileSync("zip", ["-q", "-r", zip, "."], { cwd: output });
console.log(`Pacote PHP criado: ${path.relative(process.cwd(), zip)} (${Object.keys(manifest).length} arquivos).`);
