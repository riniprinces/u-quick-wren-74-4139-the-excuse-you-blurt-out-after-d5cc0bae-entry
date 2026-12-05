import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a single excuse, blurted in the first second after the
// production database is gone. One line, 140 characters max per the kit.
const config = {
  line: "The good news is the replica is fine. The bad news is I dropped the replica too.",
  maxChars: 140,
  outputPath: "/output/entry.txt",
};

// Validation: the gate requires UTF-8 text of 1..140 characters,
// not only whitespace.
const text = config.line;
if (text.length < 1 || text.length > config.maxChars) {
  throw new Error(`line must be 1-${config.maxChars} characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
const roundTripped = Buffer.from(text, "utf8").toString("utf8");
if (roundTripped !== text) {
  throw new Error("line is not valid UTF-8 text");
}

// Deterministic write: exactly the line plus one trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync(config.outputPath, text + "\n", "utf8");
