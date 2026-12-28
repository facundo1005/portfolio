/**
 * Prerenderizado: inserta el HTML generado por React dentro de dist/index.html.
 * Se ejecuta al final de `npm run build`, después de la compilación de servidor.
 */
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = path.join(root, "dist", "index.html");
const serverDir = path.join(root, "dist-server");

const { render } = await import(pathToFileURL(path.join(serverDir, "entry-server.js")).href);

const template = await readFile(indexPath, "utf8");
const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error(`No se encontró ${marker} en dist/index.html`);
}

const appHtml = render();
await writeFile(indexPath, template.replace(marker, `<div id="root">${appHtml}</div>`), "utf8");
await rm(serverDir, { recursive: true, force: true });

console.log(`Prerenderizado: ${(appHtml.length / 1024).toFixed(1)} KB de HTML insertados en dist/index.html`);
