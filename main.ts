// your-cats-name-one-line — entry for make.fun's
// "Your Cat's Name and Why It's Called That: One Line".
// Writes a single line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Stdlib only, deterministic: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My cat is called Tax because he appears the second I open any bag, inspects it thoroughly, and takes his cut before I get a look in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
