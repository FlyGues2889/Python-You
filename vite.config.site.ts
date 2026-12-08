// 官网/文档 + 网页端：一次多页构建，两个入口共用 @m3e/web、Material Symbols 字体与 Pyodide 运行时。
// 产物写到 docs/：doc/ 的入口被移到站点根（docs/index.html），web/ 的入口在 docs/web/。
// 桌面端构建继续使用 vite.config.ts。
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { existsSync, readFileSync, renameSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const packageJson = JSON.parse(readFileSync(resolve(rootDir, "package.json"), "utf8"));
const pyodideJson = JSON.parse(readFileSync(resolve(rootDir, "node_modules/pyodide/package.json"), "utf8"));
const repoBase = (process.env.VITE_BASE || "/Python-You/").replace(/\/?$/, "/");
const outDir = resolve(rootDir, "docs");
const glob = (path: string) => path.replace(/\\/g, "/");

// 站点根入口：Rollup 按源路径输出 doc/index.html，构建结束后搬到 docs/index.html。
// HTML 里的资源地址都是 /<repo>/... 绝对路径，移动后仍指向 docs/assets。
const moveDocEntry = () => {
  const from = resolve(outDir, "doc/index.html");
  if (!existsSync(from)) return;
  renameSync(from, resolve(outDir, "index.html"));
  rmSync(resolve(outDir, "doc"), { recursive: true, force: true });
};

export default defineConfig(({ command }) => ({
  root: rootDir,
  appType: "mpa",
  base: command === "build" ? repoBase : "/",
  // 站点根图标与 .nojekyll 来自 doc/public；网页端的图标、截图与说明由下面的 copy 放到 /web/
  publicDir: resolve(rootDir, "doc/public"),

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
    {
      name: "site-move-doc-entry",
      apply: "build",
      closeBundle() {
        moveDocEntry();
      },
    },
  ],

  build: {
    outDir,
    emptyOutDir: true,
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      input: {
        index: resolve(rootDir, "doc/index.html"),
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
    entries: ["doc/index.html", "web/index.html"],
  },

  server: {
    port: 1422,
    strictPort: true,
    open: "/doc/",
    // root 是仓库根：Rust 构建目录、构建产物与 git 元数据不该进 watching
    watch: {
      ignored: ["**/src-tauri/**", "**/docs/**", "**/dist/**", "**/.git/**"],
    },
  },
}));
