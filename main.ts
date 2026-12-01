import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "Brinday";
const characterCount = Array.from(entry).length;

if (characterCount < 1 || characterCount > 20 || !/^[A-Za-z]+$/.test(entry)) {
  throw new Error("The entry must be one word of 1–20 letters without spaces.");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDirectory, { recursive: true });
await writeFile(join(outputDirectory, "entry.txt"), entry, "utf8");
