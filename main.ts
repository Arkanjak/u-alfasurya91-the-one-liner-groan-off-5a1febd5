import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One original one-line dad joke, at most 140 characters.
const entry =
  "The math teacher dumped the calculator because he was too calculating and never added anything to the relationship.";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error("entry must be 1 to 140 characters");
}

const candidates = ["/output/entry.txt", join(import.meta.dirname, "output", "entry.txt")];

let written = false;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entry, "utf8");
    written = true;
    break;
  } catch {
    // fall through to the next candidate
  }
}

if (!written) {
  throw new Error("could not write entry.txt");
}
