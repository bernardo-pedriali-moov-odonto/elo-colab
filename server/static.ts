import express, { type Express } from "express";
import fs from "fs";
import path from "path";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  const colabIndex = path.resolve(distPath, "colab", "index.html");
  if (!fs.existsSync(colabIndex)) {
    throw new Error(
      `Could not find the build directory: ${path.dirname(colabIndex)}, make sure to build the client first`,
    );
  }

  app.get("/", (_req, res) => {
    res.redirect(302, "/colab/");
  });

  app.use(express.static(distPath));

  // fall through to /colab/index.html if the file doesn't exist
  app.use(["/colab", "/colab/{*path}"], (_req, res) => {
    res.sendFile(colabIndex);
  });
}
