/**
 * Downloads a Google Material Symbols (Outlined) font that contains ONLY the icons
 * listed in src/config/materialIcons.json, into src/assets/fonts/.
 * The font is bundled into main.css, so nothing loads from Google at runtime
 * (wordpress.org does not allow fonts/CSS from external CDNs).
 *
 * Add an icon: put its name (https://fonts.google.com/icons) in materialIcons.json,
 * then run `npm run icons`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const names = JSON.parse(readFileSync(resolve(root, "src/config/materialIcons.json"), "utf8"));
const iconNames = [...new Set(names)].sort().join(",");

const cssUrl =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0" +
  `&icon_names=${iconNames}&display=block`;

// A modern browser user agent makes Google return woff2.
const headers = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
};

const css = await (await fetch(cssUrl, { headers })).text();
const fontUrl = css.match(/src:\s*url\(([^)]+)\)/)?.[1];
if (!fontUrl) {
  console.error("Could not find the font URL in the Google Fonts response:\n", css);
  process.exit(1);
}

const font = Buffer.from(await (await fetch(fontUrl, { headers })).arrayBuffer());
const out = resolve(root, "src/assets/fonts/material-symbols-outlined.woff2");
writeFileSync(out, font);
console.log(`Saved ${names.length} icons (${(font.length / 1024).toFixed(1)} KB) to ${out}`);
