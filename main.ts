import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
// The excuse works because it confesses twice: first the panic, then the
// imaginary party nobody else can verify — specific, human, and shameless.
const draft =
  "I remembered your birthday at 2 a.m., panicked, bought nothing, then threw you a flawless party in my dreams—great cake, zero witnesses.";

function checked(text: string): string {
  const line = text.trim();
  if (line.length === 0) throw new Error("entry is empty");
  if (/[\r\n]/.test(line)) throw new Error("entry must be one line");
  if (line.length > LIMIT) {
    throw new Error(`entry is ${line.length} chars, limit is ${LIMIT}`);
  }
  return line;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), checked(draft) + "\n", "utf8");
