// 文档站 + 网页端：一次多页构建，两个入口共用 @m3e/web、Material Symbols 字体与 Pyodide 运行时。
// 构建产物先写到 .site-build/，再由 scripts/sync-site.mjs 同步进 docs/（源码在 docs/site/ 与 docs/public/）。
// 桌面端构建继续使用 vite.config.ts。
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const packageJson = JSON.parse(readFileSync(resolve(rootDir, "package.json"), "utf8"));
const pyodideJson = JSON.parse(readFileSync(resolve(rootDir, "node_modules/pyodide/package.json"), "utf8"));
const repoBase = (process.env.VITE_BASE || "/Python-You/").replace(/\/?$/, "/");
const glob = (path: string) => path.replace(/\\/g, "/");

export default defineConfig(({ command }) => ({
  root: rootDir,
  appType: "mpa",
  base: command === "build" ? repoBase : "/",
  // 站点根图标与 .nojekyll 来自 docs/public；网页端的图标、截图与说明由下面的 copy 放到 /web/
  publicDir: resolve(rootDir, "docs/public"),

  define: {
    __APP_VERSION__: JSON.stringify(packageJson.version),
    __PYODIDE_VERSION__: JSON.stringify(pyodideJson.version),
  },

  resolve: {
    alias: {
      "@pyodide-cjk-font": resolve(rootDir, "web/cjkFont.ts"),
    },
  },

  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith("m3e-"),
        },
      },
    }),
    viteStaticCopy({
      targets: [
        {
          src: glob(resolve(rootDir, "web/public/*")),
          dest: "web",
          rename: { stripBase: true },
        },
        // Pyodide 运行时放站点根：两个页面共用，不依赖 CDN
        {
          src: glob(resolve(rootDir, "node_modules/pyodide/{pyodide.js,pyodide.mjs,pyodide.asm.mjs,pyodide.asm.wasm,python_stdlib.zip,pyodide-lock.json}")),
          dest: "pyodide",
          rename: { stripBase: true },
        },
        {
          src: glob(resolve(rootDir, "node_modules/pyodide/*.whl")),
          dest: "pyodide",
          rename: { stripBase: true },
        },
        {
          src: glob(resolve(rootDir, "src/assets/pyodide/*.whl")),
          dest: "pyodide",
          rename: { stripBase: true },
        },
      ],
    }),
  ],

  build: {
    outDir: resolve(rootDir, ".site-build"),
    emptyOutDir: true,
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      input: {
        index: resolve(rootDir, "docs/site/index.html"),
        web: resolve(rootDir, "web/index.html"),
      },
      output: {
        manualChunks(id) {
          if (id.includes("@m3e/web")) return "vendor-m3e";
          if (id.includes("highlight.js")) return "vendor-highlight";
          if (id.includes("/vue") || id.includes("/pinia")) return "vendor-vue";
          if (id.includes("@lezer") || id.includes("@codemirror")) return "vendor-python-indent";
        },
      },
    },
  },

  // root 是仓库根：默认扫描会把 src-tauri/target、docs 一起爬一遍，这里只认两个入口
  optimizeDeps: {
    entries: ["docs/site/index.html", "web/index.html"],
  },

  server: {
    port: 1422,
    strictPort: true,
    open: "/docs/site/",
    // root 是仓库根：Rust 构建目录、构建产物与 git 元数据不该进 watching
    watch: {
      ignored: ["**/src-tauri/**", "**/docs/assets/**", "**/docs/web/**", "**/docs/pyodide/**", "**/.site-build/**", "**/dist/**", "**/.git/**"],
    },
  },
}));
