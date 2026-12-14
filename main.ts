import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Setup: the balcony becomes the meeting room.
const setup = "My toddler locked me out on the balcony, so I presented the 9am agenda through the glass;";
// Kicker: the neighbours join the proceedings.
const kicker = " two neighbours seconded it.";
const entry = setup + kicker;

if (entry.length === 0 || entry.length > 120 || /[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be 1–120 characters on a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
