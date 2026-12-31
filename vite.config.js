import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = dirname(fileURLToPath(import.meta.url));

function privacyRoutes() {
  const rewrite = (req, _res, next) => {
    const raw = req.url ?? "/";
    const path = raw.split("?")[0];
    if (path === "/privacy" || path === "/privacy/") {
      const query = raw.includes("?") ? `?${raw.split("?").slice(1).join("?")}` : "";
      req.url = `/privacy.html${query}`;
    }
    next();
  };

  return {
    name: "thanavox-privacy-routes",
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
    writeBundle(options) {
      const dir = options.dir ?? resolve(root, "dist");
      mkdirSync(resolve(dir, "privacy"), { recursive: true });
      copyFileSync(resolve(dir, "privacy.html"), resolve(dir, "privacy", "index.html"));
    },
  };
}

export default defineConfig({
  plugins: [privacyRoutes()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        privacy: resolve(root, "privacy.html"),
      },
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
});
