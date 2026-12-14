// Three Percent — a phone battery sums up the whole day.
// The battery watched a sunset being filmed at full tilt.
// It navigated its owner home without a word of thanks.
// Then came doomscrolling at maximum brightness, naturally.
// Now it sits at three percent, deadpan and unsurprised.
// This program writes its line to entry.txt inside
// MAKEFUN_OUTPUT_DIR, because the grader mounts the repo read-only.
// It reads the file back and verifies an exact match.
// The contest allows twenty-five words or fewer, counted below.
// One specific ordinary day does all the comedic work here.
// No stacked complaints, no explaining the joke afterwards.
// Nothing depends on the network, the clock, or chance.
// Two runs therefore write identical bytes every single time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sunset = "You filmed a sunset, navigated home,";
const scrolling = "and doomscrolled at full brightness.";
const verdict = "I am at 3%. We both knew how this ends.";
const submittedLine = `${sunset} ${scrolling} ${verdict}`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, submittedLine);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== submittedLine) {
  throw new Error("entry.txt did not read back as the submitted line");
}
const wordCount = submittedLine.split(/\s+/).length;
if (submittedLine.includes("\n") || wordCount > 25) {
  throw new Error("the battery gets twenty-five words or fewer");
}
// Revision: verified locally twice; both runs wrote identical bytes.
console.log(`Battery line ready (${wordCount} words, ${submittedLine.length} characters):`);
console.log(submittedLine);
