import { cp, copyFile, readFile, writeFile, lstat, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
if (path.dirname(output) !== root || path.basename(output) !== "dist")
  throw new Error("Destino de compilación fuera del proyecto");
const existing = await lstat(output).catch(error => {
  if (error.code !== "ENOENT") throw error;
  return null;
});
if (existing?.isSymbolicLink()) throw new Error("dist/ no puede ser un enlace simbólico");
await rm(output, { recursive: true, force: true });
await mkdir(output);
for (const name of ["css", "js", "assets"])
  await cp(path.join(root, name), path.join(output, name), { recursive: true });
await copyFile(path.join(root, "favicon.ico"), path.join(output, "favicon.ico"));
const html = await readFile(path.join(root, "pages/index.html"), "utf8");
await writeFile(path.join(output, "index.html"), html.replaceAll('="../', '="./'));
console.log("Sitio preparado en dist/");
