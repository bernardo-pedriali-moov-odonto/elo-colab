import { build } from "vite";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import path from "node:path";

const root = path.resolve("generated-artifacts");
const output = path.join(root, "elo-colab-site-estatico");
const publicDir = path.join(output, "site-publico");
const colabDir = path.join(publicDir, "colab");
const zip = path.join(root, "elo-colab-site-estatico.zip");
await mkdir(root, { recursive: true });
await rm(output, { recursive: true, force: true });
await rm(zip, { force: true });
process.env.NODE_ENV = "production";
await build({
  mode: "production",
  build: { outDir: colabDir, emptyOutDir: true, sourcemap: false },
});
await cp("hosting/static.htaccess", path.join(colabDir, ".htaccess"));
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
if (Object.keys(manifest).some((filename) => /\.(php|env|jsonl?)$/i.test(filename) || /(^|\/)(elo-private|node_modules|dist)(\/|$)/i.test(filename))) {
  throw new Error("O pacote estático não pode incluir código executável, dados ou dependências.");
}
await writeFile(path.join(output, "SHA256SUMS.txt"), Object.entries(manifest)
  .map(([filename, hash]) => `${hash}  ${filename}`).join("\n") + "\n");

if (process.platform === "win32") {
  const psScript = `
    Add-Type -AssemblyName System.IO.Compression
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $src = [System.IO.Path]::GetFullPath($env:ELO_ZIP_SRC)
    $dst = [System.IO.Path]::GetFullPath($env:ELO_ZIP_DST)
    if (Test-Path $dst) { Remove-Item $dst -Force }
    $archive = [System.IO.Compression.ZipFile]::Open($dst, [System.IO.Compression.ZipArchiveMode]::Create)
    try {
      Get-ChildItem -Path $src -Recurse -File -Force | ForEach-Object {
        $rel = $_.FullName.Substring($src.Length).TrimStart('\\', '/').Replace('\\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
      }
    } finally {
      $archive.Dispose()
    }
  `;
  execFileSync("powershell", ["-NoProfile", "-Command", psScript], {
    stdio: "inherit",
    env: { ...process.env, ELO_ZIP_SRC: output, ELO_ZIP_DST: zip },
  });
} else {
  execFileSync("zip", ["-q", "-r", zip, "."], { cwd: output });
}
console.log(`Pacote estático criado: ${path.relative(process.cwd(), zip)} (${Object.keys(manifest).length} arquivos).`);
