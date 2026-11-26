// The One-Line Cat Joke That Lands — one line about a cat
// walking across a keyboard. make.fun entry for
// u-aldy998-the-one-line-cat-joke-that-lands-a7b18262.
// Writes the joke, one line, to /output/entry.txt.
//
// The joke lands because the cat is better at security than its
// owner: it walked across the keyboard and wrote a better
// password than any the owner ever chose. It is now the only
// password remembered — and the owner has no idea what it is.
// The cat holds the keys.

import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My cat walked over my keyboard and wrote a better password than any I have ever chosen. It is now the only one I remember, and I have no idea what it is.";

const TOP = 200;

if (joke.length < 1 || joke.length > TOP) {
  throw new Error(`joke must be 1-${TOP} characters; got ${joke.length}`);
}
const broken = joke.split("\n");
if (broken.length !== 1 || joke.trim().length === 0) {
  throw new Error("joke must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(`wrote /output/entry.txt (${joke.length} characters)`);
console.log(joke);
