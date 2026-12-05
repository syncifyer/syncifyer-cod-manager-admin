import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/**
 * - `npm run dev`   → mode "development" → .env.development (+ .env.development.local)
 * - `npm run build` → mode "production"  → .env.production
 *
 * Production build: one IIFE bundle (dist/main.js + dist/main.css) loaded by the plugin.
 * React is EXTERNAL: WordPress provides it (handles react, react-dom, react-jsx-runtime;
 * WordPress 6.6+). In `npm run dev`, React comes from node_modules.
 */
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    resolve: {
      alias: {
        src: path.resolve(__dirname, "src"),
      },
    },
    define:
      command === "build" ? { "process.env.NODE_ENV": JSON.stringify("production") } : {},
    // Keep function names so the built file still contains __("Text", "syncifyer-cod-manager")
    // calls: `wp i18n make-pot` extracts translatable strings from dist/main.js.
    esbuild: {
      minifyIdentifiers: false,
      ...(env.VITE_REMOVE_CONSOLE === "true" ? { drop: ["console", "debugger"] } : {}),
    },
    server: {
      port: 5173,
    },
    build: {
      target: "es2018",
      outDir: "dist",
      emptyOutDir: true,
      cssCodeSplit: false,
      lib: {
        entry: "src/main.tsx",
        name: "SyncodAdmin",
        formats: ["iife"],
        fileName: () => "main.js",
        cssFileName: "main",
      },
      rollupOptions: {
        external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"],
        output: {
          globals: {
            react: "React",
            "react-dom": "ReactDOM",
            "react-dom/client": "ReactDOM",
            "react/jsx-runtime": "ReactJSXRuntime",
          },
        },
      },
    },
  };
});
