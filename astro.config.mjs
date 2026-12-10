import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import { collectionSearch } from "./scripts/admin-search/vite-plugin.mjs";
import { unified } from "@astrojs/markdown-remark";
import { preparePhotos } from "./scripts/photos/prepare.mjs";
import { prepareMediaManifest } from "./scripts/media/manifest.mjs";
import { prepareContentPreviews } from "./scripts/media/previews.mjs";
import { remarkContentDisplayImages } from "./scripts/media/display-images.mjs";
import { remarkHeadingIds } from "./scripts/content/heading-ids.mjs";
import { localContentImport } from "./scripts/import/vite-plugin.mjs";
import { localPhotoSlugs } from "./scripts/photo-slug/vite-plugin.mjs";
import { codeHighlighting } from "./src/lib/code-highlighting.mjs";
import { searchDiscovery } from "./scripts/seo/integration.mjs";

const require = createRequire(import.meta.url);
const environment = loadEnv(process.argv[2] === "dev" ? "development" : "production", process.cwd(), "");

const localFitnessPreview = () => ({
  name: "local-fitness-preview",
  apply: "serve",
  configureServer(server) {
    // Vite excludes .env-prefixed files from its static file serving.
    const previewFile = new URL("./output/.env.fitness-preview.json", import.meta.url);
    const loopbackAddresses = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);
    server.middlewares.use(async (request, response, next) => {
      if (request.method !== "GET" || request.url?.split("?")[0] !== "/api/fitness"
        || !loopbackAddresses.has(request.socket.remoteAddress)) {
        return next();
      }

      let body;
      try {
        body = await readFile(previewFile, "utf8");
      } catch (error) {
        if (error.code !== "ENOENT") return next(error);
        body = JSON.stringify({ snapshot: null });
      }
      response.setHeader("Content-Type", "application/json; charset=utf-8");
      response.setHeader("Cache-Control", "no-store");
      response.end(body);
    });
  },
});

const prepareUploadedPhotos = () => ({
  name: "prepare-uploaded-photos",
  configureServer(server) {
    let timer;
    const schedule = (file) => {
      if (/-preview-(?:480|222|2400)\.webp$/.test(file)) return;
      if (!file.includes("/public/media/") && !file.includes("/src/content/")) return;
      clearTimeout(timer);
      timer = setTimeout(() => { preparePhotos().then(() => prepareContentPreviews(undefined, { includeDrafts: true })).then(() => prepareMediaManifest()).catch((error) => server.config.logger.error(String(error))); }, 800);
    };
    server.watcher.on("add", schedule);
    server.watcher.on("change", schedule);
    server.watcher.on("unlink", schedule);
  },
});

export default defineConfig({
  output: "static",
  markdown: { shikiConfig: codeHighlighting, processor: unified({ remarkPlugins: [remarkContentDisplayImages, remarkHeadingIds] }) },
  site: environment.SITE_URL || "https://smileoleo.com",
  redirects: {
    "/about": "/",
    "/en/about": "/en/",
    "/en/projects/wanderland": "/en/projects/wispora",
    "/en/projects/homagine-app": "/en/projects/Zhaichangxiang-App",
    "/en/projects/homagine-website": "/en/projects/zhaichangxiang-website",
    "/en/writing/energy-management-at-35": "/en/writing/energy-management-at-30",
    "/en/photos/entry-f02d3fccf3": "/en/photos/walk-slowly-along-the-forest-path",
    "/en/photos/the-pier-under-the-blue-night": "/en/photos/the-pier-under-the-blue-night-sky",

    "/projects/wanderland": "/projects/wispora",
    "/projects/homagine-app": "/projects/Zhaichangxiang-App",
    "/projects/homagine-website": "/projects/zhaichangxiang-website",
    "/writing/energy-management-at-35": "/writing/energy-management-at-30",
    "/photos/entry-f02d3fccf3": "/photos/walk-slowly-along-the-forest-path",
    "/photos/the-pier-under-the-blue-night": "/photos/the-pier-under-the-blue-night-sky",
  },
  integrations: [searchDiscovery(), ...(process.env.NODE_ENV === "production" ? [] : [react(), keystatic(), localContentImport(), localPhotoSlugs()])],
  vite: {
    // Keep check/build from replacing the running dev server's optimized dependencies.
    cacheDir: fileURLToPath(new URL(`./node_modules/.vite/${process.argv[2] ?? "astro"}/`, import.meta.url)),
    plugins: [prepareUploadedPhotos(), collectionSearch(), localFitnessPreview()],
    // Keep CMS adapters live while prebundling their underlying native controls.
    optimizeDeps: {
      exclude: ["@keystar/ui/table", "@keystar/ui/list-view", "@keystar/ui/text-field", "@keystar/ui/number-field", "@keystar/ui/picker", "@keystar/ui/combobox"],
      include: ["@local/keystar-table", "@local/keystar-list-view", "@local/keystar-text-field", "@local/keystar-number-field", "@local/keystar-picker", "@local/keystar-combobox"],
    },
    resolve: {
      alias: [
        { find: /^@keystar\/ui\/table$/, replacement: fileURLToPath(new URL("./src/admin/keystatic-table.js", import.meta.url)) },
        { find: /^@local\/keystar-table$/, replacement: require.resolve("@keystar/ui/table") },
        { find: /^@keystar\/ui\/list-view$/, replacement: fileURLToPath(new URL("./src/admin/keystatic-list-view.js", import.meta.url)) },
        { find: /^@local\/keystar-list-view$/, replacement: require.resolve("@keystar/ui/list-view") },
        { find: /^@keystar\/ui\/text-field$/, replacement: fileURLToPath(new URL("./src/admin/keystatic-text-field.js", import.meta.url)) },
        { find: /^@local\/keystar-text-field$/, replacement: require.resolve("@keystar/ui/text-field") },
        { find: /^@keystar\/ui\/number-field$/, replacement: fileURLToPath(new URL("./src/admin/keystatic-number-field.js", import.meta.url)) },
        { find: /^@local\/keystar-number-field$/, replacement: require.resolve("@keystar/ui/number-field") },
        { find: /^@keystar\/ui\/picker$/, replacement: fileURLToPath(new URL("./src/admin/keystatic-picker.js", import.meta.url)) },
        { find: /^@local\/keystar-picker$/, replacement: require.resolve("@keystar/ui/picker") },
        { find: /^@keystar\/ui\/combobox$/, replacement: fileURLToPath(new URL("./src/admin/keystatic-combobox.js", import.meta.url)) },
        { find: /^@local\/keystar-combobox$/, replacement: require.resolve("@keystar/ui/combobox") },
      ],
    },
  },
});
