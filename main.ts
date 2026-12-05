// Tidewright — a four-line game pitch for The Hundred-Play Pitch Jam.
// Writes the pitch to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PITCH = [
  "Name: Tidewright",
  "Hook: You crank the sea itself up and down around a tiny harbor town, and every low tide turns the seabed into a treasure map with a deadline.",
  "Core loop: In the first thirty seconds you crank the tide down, sprint across the exposed seabed, and pry a stranded chest loose before the water rushes back in.",
  "Why replay: Each run shuffles a new tide deck, hides different wrecks under the sand, and posts fresh bounties from the townsfolk for what the sea gives back, so no two low tides ever play the same.",
].join("\n") + "\n";

// Gate, mirroring RULES.txt: 1-800 chars, exactly four lines, at most 120 words.
const words = PITCH.trim().split(/\s+/).length;
const lines = PITCH.trimEnd().split("\n").length;
if (PITCH.length < 1 || PITCH.length > 800) throw new Error(`entry is ${PITCH.length} chars, must be 1-800`);
if (lines !== 4) throw new Error(`entry has ${lines} lines, must be exactly 4`);
if (words > 120) throw new Error(`entry has ${words} words, must be at most 120`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${PITCH.length} chars)`);
