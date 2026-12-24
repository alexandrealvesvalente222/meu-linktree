import { defineConfig } from "vite";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const pages = [
  "index",
  "curriculo",
  "trabalho",
  "pesquisa",
  "masterset",
  "404",
];

function cleanUrls() {
  const rewrite = (req, _res, next) => {
    const raw = req.url || "/";
    const [pathname, query] = raw.split("?");
    const suffix = query ? `?${query}` : "";

    if (pathname === "/" || pathname.includes(".")) {
      next();
      return;
    }

    const clean = pathname.replace(/\/$/, "");
    if (pages.includes(clean.slice(1))) {
      req.url = `${clean}.html${suffix}`;
    } else {
      req.url = `/404.html${suffix}`;
    }

    next();
  };

  return {
    name: "clean-urls",
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  appType: "mpa",
  plugins: [cleanUrls()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page, resolve(__dirname, `${page}.html`)]),
      ),
    },
  },
});
