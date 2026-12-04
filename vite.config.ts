import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

const defaultOutDir = path.resolve(import.meta.dirname, "dist/public/colab");

function colabSubpathPlugin(): Plugin {
  let outDir = defaultOutDir;

  return {
    name: "elo-colab-subpath",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    buildStart() {
      if (path.resolve(outDir) === defaultOutDir) {
        fs.rmSync(path.dirname(outDir), { recursive: true, force: true });
      }
    },
    closeBundle() {
      const indexFile = path.join(outDir, "index.html");
      if (!fs.existsSync(indexFile)) return;

      fs.copyFileSync(indexFile, path.join(outDir, "404.html"));

      if (path.resolve(outDir) === defaultOutDir) {
        const publicRoot = path.dirname(outDir);
        const redirectHtml = `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0;url=/colab/" />
    <link rel="canonical" href="/colab/" />
    <title>ELO CoLab</title>
    <script>window.location.replace("/colab/" + window.location.search + window.location.hash);</script>
  </head>
  <body>
    <p>Redirecionando para <a href="/colab/">/colab/</a>...</p>
  </body>
</html>
`;
        fs.writeFileSync(path.join(publicRoot, "index.html"), redirectHtml, "utf8");
      }
    },
  };
}

export default defineConfig({
  base: "/colab/",
  plugins: [
    react(),
    colabSubpathPlugin(),
    ...(process.env.NODE_ENV !== "production" ? [runtimeErrorOverlay()] : []),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: defaultOutDir,
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
