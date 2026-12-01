import { mkdirSync, writeFileSync } from "node:fs";

// The Useless Invention Pitch Tank — one line selling a completely useless
// everyday invention to a sharp-tongued AI investor judge.
//
// Joke construction: a named gadget (DustReturn 5000) + an ordinary job it
// does worse than nothing (a vacuum that returns the dirt) + a deadpan
// payoff that follows the absurdity through (the dirt is now "sorted by
// size") + a confident investor ask, delivered with a straight face.
const PRODUCT = "the DustReturn 5000";
const HOOK = `Meet ${PRODUCT}: a vacuum that sucks up every crumb, then politely puts it all back.`;
const PAYOFF = "Your floor stays dirty, but the dirt is now sorted by size.";
const ASK = "Seeking $750K for 10%.";

const PITCH = `${HOOK} ${PAYOFF} ${ASK}`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Refuse to write anything that would fail it.
const chars = [...PITCH].length;
if (chars < 1 || chars > 200 || PITCH.trim().length === 0) {
  throw new Error(`Pitch is ${chars} characters; gate requires 1-200.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
