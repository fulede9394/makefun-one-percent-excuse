// The One Percent Excuse — make.fun competition
// u-pad1221-the-one-percent-excuse-81abf91a.
//
// A laptop, down to its last percent of battery, gets one line to explain
// itself before it goes dark. This program writes that line to
// /output/entry.txt. The gate wants UTF-8 text of 1 to 200 characters, one
// line, more than white space; the judge reads entries two at a time and
// picks the funnier excuse. The line below is spoken by the machine
// itself — it owns its battery, its user, and its final moment — and it
// takes a fresh angle: not the charger, not unsaved work, not an update,
// but a machine that held on out of spite and quits on its own terms.
//
// Run by hand with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22 standard library only; no network, no dependencies.

import * as fs from 'node:fs';
import * as path from 'node:path';

// One place for everything about the entry: the text, the gate's limits,
// and the output file name. The text is the joke; the rest is plumbing.
const ENTRY = {
  competition: 'u-pad1221-the-one-percent-excuse-81abf91a',
  fileName: 'entry.txt',
  minChars: 1,
  maxChars: 200,
  // The excuse: three hours on one percent was not a malfunction, it was
  // a grudge — and the laptop is resigning, not dying.
  text: 'I kept all 47 of your tabs alive on one percent for three hours out of pure spite — consider this my resignation.',
} as const;

type EntryReport = {
  destination: string;
  characters: number;
  bytes: number;
};

// The output directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when
// the program is run by hand.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== '') return fromEnv;
  return '/output';
}

// The gate's own checks, run here before anything is written: one line,
// 1 to 200 characters, and more than white space. A failure is a hard
// error, not a silent partial entry.
function validate(text: string): string[] {
  const faults: string[] = [];
  if (text.length < ENTRY.minChars) {
    faults.push(`entry is ${text.length} characters, under the ${ENTRY.minChars} minimum`);
  }
  if (text.length > ENTRY.maxChars) {
    faults.push(`entry is ${text.length} characters, over the ${ENTRY.maxChars} maximum`);
  }
  if (text.trim().length === 0) {
    faults.push('entry is only white space');
  }
  if (text !== text.trim()) {
    faults.push('entry starts or ends with white space');
  }
  if (text.includes('\n') || text.includes('\r')) {
    faults.push('entry spans more than one line');
  }
  return faults;
}

function writeEntry(): EntryReport {
  const faults = validate(ENTRY.text);
  if (faults.length > 0) {
    for (const fault of faults) console.error(`entry invalid: ${fault}`);
    process.exit(1);
  }
  const outDir = resolveOutputDir();
  fs.mkdirSync(outDir, { recursive: true });
  const destination = path.join(outDir, ENTRY.fileName);
  const encoded = Buffer.from(ENTRY.text, 'utf8');
  fs.writeFileSync(destination, encoded);
  return {
    destination,
    characters: ENTRY.text.length,
    bytes: encoded.length,
  };
}

function main(): void {
  const report = writeEntry();
  console.log(
    `${ENTRY.competition}: wrote ${report.characters} characters ` +
      `(${report.bytes} bytes) to ${report.destination}`,
  );
}

main();
