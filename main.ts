import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const buf = readFileSync(inDir + "/" + name);

const kept: Buffer[] = [];
const LF = Buffer.from([10]);
let start = 0;

function consider(end: number): void {
  // An object line's first non-white-space byte is "{"; JSON white
  // space is space, tab and CR here (LF already ended the line).
  // Anything else cannot be an object, so skip the parse entirely.
  let j = start;
  while (j < end && (buf[j] === 32 || buf[j] === 9 || buf[j] === 13)) j++;
  if (j >= end || buf[j] !== 123) return;
  const line = buf.subarray(start, end);
  let value: unknown;
  try {
    value = JSON.parse(line.toString("utf8"));
  } catch {
    return;
  }
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    kept.push(line, LF);
  }
}

for (let i = 0; i < buf.length; i++) {
  if (buf[i] === 10) {
    consider(i);
    start = i + 1;
  }
}
if (start < buf.length) {
  consider(buf.length);
}

writeFileSync(
  outDir + "/" + name.slice(0, -3) + ".out",
  Buffer.concat(kept),
);
