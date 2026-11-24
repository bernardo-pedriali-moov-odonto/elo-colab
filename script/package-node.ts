import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import path from "node:path";

const parent = path.resolve("generated-artifacts");
const output = path.join(parent, "elo-colab-node");
const zip = path.join(parent, "elo-colab-node-postgresql.zip");
await mkdir(parent, { recursive: true });
await rm(output, { force: true, recursive: true });
await rm(zip, { force: true });
await mkdir(output, { recursive: true });
await cp("dist", path.join(output, "dist"), { recursive: true });
const pkg = JSON.parse(await readFile("package.json", "utf8"));
pkg.scripts = { start: "NODE_ENV=production node dist/index.cjs" };
await writeFile(path.join(output, "package.json"), JSON.stringify(pkg, null, 2) + "\n");
await cp("package-lock.json", path.join(output, "package-lock.json"));
await cp("hosting/NODE.md", path.join(output, "LEIA-ME-NODE.md"));
await cp("hosting/node-schema.sql", path.join(output, "schema-banco-novo.sql"));
const lines: string[] = [];
async function walk(directory: string) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) await walk(filename);
    else lines.push(`${createHash("sha256").update(await readFile(filename)).digest("hex")}  ${path.relative(output, filename)}`);
  }
}
await walk(output);
await writeFile(path.join(output, "SHA256SUMS.txt"), lines.join("\n") + "\n");
execFileSync("zip", ["-q", "-r", zip, "."], { cwd: output });
console.log(`Pacote Node criado: ${path.relative(process.cwd(), zip)}`);
