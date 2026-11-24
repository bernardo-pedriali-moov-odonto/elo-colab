import { mkdir, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";

// Fetch once; deployment builds use these committed local fonts, with no network.
const dir = "client/public/fonts";
await mkdir(dir, { recursive: true });
const url = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap";
const css = execFileSync("curl", ["-fsSL", "--retry", "2", "-A", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36", url], { encoding: "utf8" });
const blocks = css.match(/\/\* latin(?:-ext)? \*\/\s*@font-face\s*\{[^}]+\}/g);
if (!blocks?.length) throw new Error("Não foi possível identificar as fontes latinas.");
const downloaded = new Set<string>();
const local = blocks.map((block) => block.replace(/https:\/\/fonts\.gstatic\.com\/[^)]+/g, (source) => {
  const filename = new URL(source).pathname.split("/").pop()!;
  if (!downloaded.has(filename)) {
    execFileSync("curl", ["-fsSL", "--retry", "2", source, "-o", `${dir}/${filename}`]);
    downloaded.add(filename);
  }
  return `/fonts/${filename}`;
})).join("\n\n");
await writeFile(`${dir}/fonts.css`, local + "\n");
for (const family of ["cormorantgaramond", "dmsans", "librebaskerville"]) {
  execFileSync("curl", ["-fsSL", "--retry", "2", `https://raw.githubusercontent.com/google/fonts/main/ofl/${family}/OFL.txt`, "-o", `${dir}/LICENSE-${family}.txt`]);
}
console.log(`${downloaded.size} arquivos de fontes locais, CSS e licenças preparados.`);
