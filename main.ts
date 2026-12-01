import { mkdirSync, writeFileSync } from "node:fs";

// The Useless Invention Pitch Tank — one line selling a completely useless
// everyday invention: the DustReturn 5000, a vacuum that undoes its own job.
const PITCH =
  "Meet the DustReturn 5000: a vacuum that sucks up every crumb, then politely puts it all back. Your floor stays dirty, but now it's organized dirt. Seeking $750K for 10%.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
