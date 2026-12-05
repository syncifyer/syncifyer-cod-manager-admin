/**
 * Copies the production build into the plugin repo:
 *   dist/main.js, dist/main.css -> ../plugin/assets/admin/
 *
 * The uncompiled source is NOT copied: it lives in the public admin-app repository,
 * linked from the plugin's readme.txt ("Source Code" section, wordpress.org guideline 4).
 */
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const plugin = resolve(root, "../plugin");

if (!existsSync(plugin)) {
  console.error(`Plugin folder not found: ${plugin}`);
  process.exit(1);
}

const assets = resolve(plugin, "assets/admin");
rmSync(assets, { recursive: true, force: true });
mkdirSync(assets, { recursive: true });

for (const file of ["main.js", "main.css"]) {
  const from = resolve(root, "dist", file);
  if (!existsSync(from)) {
    console.error(`Missing build file: ${from} (run npm run build)`);
    process.exit(1);
  }
  cpSync(from, resolve(assets, file));
}

console.log(`Copied build to ${assets}`);
