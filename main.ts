// NAICHA shopfront entry: copy the bundled 600x800 image to /output/entry.png.
import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const inputs = existsSync(inDir)
  ? readdirSync(inDir).filter((n) => n.endsWith(".in"))
  : [];
for (const name of inputs) {
  copyFileSync(src, join(outDir, name.replace(/\.in$/, "") + ".out"));
}
copyFileSync(src, join(outDir, "entry.png"));
