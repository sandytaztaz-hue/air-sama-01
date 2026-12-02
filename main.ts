import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");
const targetPath = "/output/entry.txt";

const raw = readFileSync(sourcePath, "utf8");
const line = raw.replace(/\r?\n$/, "").trimEnd();

if (line.trim().length === 0) {
  throw new Error("entry.txt is blank");
}
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry is ${line.length} chars, must be 1-140 chars`);
}

mkdirSync(dirname(targetPath), { recursive: true });
writeFileSync(targetPath, line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
