// 网页端构建配置：root 指向 web/，产物直接写入 docs/（GitHub Pages 的 /docs 目录）。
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
const repoBase = process.env.VITE_BASE || "/Python-You/";

export default defineConfig(({ command, isPreview }) => ({
  root: resolve(rootDir, "web"),
  // 本地 dev 用根路径；构建与 preview 按仓库名使用 GitHub Pages 子路径
  base: command === "build" || isPreview ? repoBase : "/",
  publicDir: resolve(rootDir, "web/public"),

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
    // Pyodide 运行时随站点一起发布，不依赖 CDN。
    viteStaticCopy({
      targets: [
        {
          src: resolve(rootDir, "node_modules/pyodide/{pyodide.js,pyodide.mjs,pyodide.asm.mjs,pyodide.asm.wasm,python_stdlib.zip,pyodide-lock.json}").replace(/\\/g, "/"),
          dest: "pyodide",
          rename: { stripBase: true },
        },
        {
          src: resolve(rootDir, "node_modules/pyodide/*.whl").replace(/\\/g, "/"),
          dest: "pyodide",
          rename: { stripBase: true },
        },
        {
          src: resolve(rootDir, "src/assets/pyodide/*.whl").replace(/\\/g, "/"),
          dest: "pyodide",
          rename: { stripBase: true },
        },
      ],
    }),
  ],

  build: {
    outDir: resolve(rootDir, "docs"),
    emptyOutDir: true,
    chunkSizeWarningLimit: 1300,
    rollupOptions: {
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

  server: {
    port: 1421,
    strictPort: true,
  },
}));
