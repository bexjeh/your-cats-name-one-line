// Entry for the make.fun bounty about a cat's name.
// This script drops one line into the grader's output folder:
// the cat's name, and the habit that earned it.
// Nothing beyond the Node standard library is used, and the
// bytes written are identical on every single run.
import * as fs from "node:fs";
import * as path from "node:path";

const felineLine =
  "My cat is called Tax because he appears the second I open any bag, inspects it thoroughly, and takes his cut before I get a look in.";

function emit(): void {
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, "entry.txt"), felineLine, "utf8");
}

// Run it: the line lands in entry.txt, byte for byte.
emit();
