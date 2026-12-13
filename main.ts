import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Final note. The humour is the writer's double sacrifice — getting up
// first and taking the short shower — so it stays warm with no dig at
// the reader, and the sign-off gives it one specific person's voice.
const NOTE =
  "Morning. I love you more than a long shower, so there's still hot water. — the one who got up first";

const OUTPUT_PATH = "/output/entry.txt";

const charCount = [...NOTE].length;
if (NOTE.trim().length === 0 || charCount < 1 || charCount > 140) {
  throw new Error(`note must be 1-140 characters, got ${charCount}`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, NOTE, "utf8");
