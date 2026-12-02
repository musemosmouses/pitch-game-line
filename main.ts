// Pitch a Game in One Line — a program that writes one original
// one-line game pitch (at most 140 characters) to entry.txt.
// The pitch is a fixed string: no randomness, no network, no clock, so
// the program is fully deterministic and writes byte-identical output
// on every run. The output directory comes from MAKEFUN_OUTPUT_DIR,
// falling back to a local out/ directory for manual runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 111 characters, under the 140-character cap.
// The game is DRAGON'S REST: a retired dragon runs a bed-and-breakfast,
// and the playable moment is serving breakfast to the knights who rode
// in to slay you — the monster plays host while the heroes are guests,
// so every morning is a negotiation with your own would-be killers.
const ENTRY =
  "DRAGON'S REST: you're a retired dragon running a B&B, serving breakfast to the knights who rode in to slay you.";

// Guard: the gate rejects anything outside 1..140 characters (or
// whitespace only), so refuse loudly instead of writing an invalid entry.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
    throw new Error(`entry is ${text.length} characters, outside the 1..140 gate`);
  }
}

function entryPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
  mkdirSync(outDir, { recursive: true });
  return join(outDir, "entry.txt");
}

function main(): void {
  validateEntry(ENTRY);
  // Write the line exactly, with no trailing newline, so the file holds
  // precisely the one line the judge reads.
  writeFileSync(entryPath(), ENTRY, "utf8");
}

main();
