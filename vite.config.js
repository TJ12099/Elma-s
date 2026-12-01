import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";

const root = path.resolve(".");
const imagesDir = path.join(root, "Images");
const contentFile = path.join(root, "src", "data", "content.json");
const passwordFile = path.join(root, "editor.password");

const types = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function attachLocalTools(server) {
  server.middlewares.use(async (req, res, next) => {
    const url = req.url || "";

    if (url.startsWith("/images/")) {
      const rel = decodeURIComponent(url.slice("/images/".length).split("?")[0]);
      const full = path.normalize(path.join(imagesDir, rel));
      if (!full.startsWith(imagesDir) || !fs.existsSync(full) || !fs.statSync(full).isFile()) {
        res.statusCode = 404;
        res.end("Not found");
        return;
      }
      res.setHeader("Content-Type", types[path.extname(full).toLowerCase()] || "application/octet-stream");
      fs.createReadStream(full).pipe(res);
      return;
    }

    if (url.split("?")[0] === "/api/content" && req.method === "POST") {
      try {
        const password = fs.readFileSync(passwordFile, "utf8").trim();
        const body = JSON.parse(await readBody(req));
        if (!body || body.password !== password) {
          res.statusCode = 401;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: false, error: "That password is not right." }));
          return;
        }
        const content = body.content;
        if (!content || !Array.isArray(content.items) || !Array.isArray(content.promotions) || !Array.isArray(content.hours) || !Array.isArray(content.categories)) {
          res.statusCode = 400;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: false, error: "The menu data is missing a section." }));
          return;
        }
        fs.writeFileSync(contentFile, JSON.stringify(content, null, 2));
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ ok: true }));
      } catch {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ ok: false, error: "Could not save. Try again." }));
      }
      return;
    }

    next();
  });
}

function localContentPlugin() {
  return {
    name: "elmas-local-content",
    configureServer: attachLocalTools,
    configurePreviewServer: attachLocalTools,
    writeBundle() {
      fs.cpSync(imagesDir, path.resolve("dist/images"), { recursive: true });
    },
  };
}

export default defineConfig({
  plugins: [react(), localContentPlugin()],
  server: { port: 5173 },
});
