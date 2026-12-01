// Sell Ice to a Penguin in One Line — entry program.
// Writes the pitch to /output/entry.txt for the make.fun judge.
//
// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entryConfig = {
  // One line, at most 199 characters, that sells ice to a penguin.
  // Angle: luxury scarcity — a hand-cut glacier shard with provenance,
  // so the penguin buys status, not cold. Deliberately avoids the
  // snow, cold and fish jokes every other line will reach for.
  pitch:
    "This isn't ice — it's a limited-edition glacier shard, hand-cut by a walrus sommelier, and it comes with a certificate proving your berg is better than theirs.",
  minChars: 1,
  maxChars: 199,
  outDir: "/output",
  outName: "entry.txt",
};

function validatePitch(text: string): void {
  // Guard: the em dash counts as one character; count raw chars, not bytes.
  const trimmed = text.trim();
  if (trimmed.length < entryConfig.minChars) {
    throw new Error("pitch is empty");
  }
  if (text.length > entryConfig.maxChars) {
    throw new Error(`pitch is ${text.length} chars, over the ${entryConfig.maxChars} cap`);
  }
  if (trimmed !== text) {
    throw new Error("pitch must not have leading or trailing whitespace");
  }
}

function buildEntryPath(): string {
  return join(entryConfig.outDir, entryConfig.outName);
}

function main(): void {
  validatePitch(entryConfig.pitch);
  const target = buildEntryPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entryConfig.pitch, "utf8");
  console.log(`wrote ${target} (${entryConfig.pitch.length} chars)`);
}

main();
