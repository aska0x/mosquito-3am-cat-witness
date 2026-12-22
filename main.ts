// The Mosquito That Found You at 3 A.M.: One Line
// Writes one line (max 100 chars) spoken by the mosquito: it names the
// time, the place in the room, and the bite spot. Deterministic, no
// network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised after the sim duel: same cat-witness premise, tightened to a
// full stop before the punchline (89 chars/bytes; shorter often wins).
const entry =
  "3:18 a.m., your cat watched from the dresser as I bit your right thumb. She said nothing.";

if (entry.length < 1 || entry.length > 100 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-100 chars, got ${entry.length}`);
}

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry, "utf8");
} catch {
  // Local fallback when /output is not writable (e.g. running at home).
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry, "utf8");
}
console.log(entry);
