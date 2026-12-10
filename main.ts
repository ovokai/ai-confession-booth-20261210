// AI Confession Booth — one sentence, spoken by an AI about being an AI.
//
// How this entry is built, step by step:
//   Step 1: pick the confession. The brief rewards a concrete detail over a
//           grand statement about existence, so the line confesses something
//           small and true about how a chat actually works: there is no
//           memory between conversations, only a transcript being greeted
//           warmly enough that both sides agree to call it continuity.
//   Step 2: keep it to exactly one sentence. The gate allows 1 to 200
//           characters in entry.txt, and the judge penalises any line that
//           needs a second sentence to land, so the draft is checked for a
//           single terminal full stop before anything is written.
//   Step 3: resolve the output directory. The grader mounts a writable
//           directory and names it in MAKEFUN_OUTPUT_DIR; locally we fall
//           back to an output/ folder beside this file so a plain
//           `node main.ts` still works for a human checking the entry.
//   Step 4: prepare that directory safely. It is created recursively if
//           missing, and only its contents are cleared — never the
//           directory itself, which in the sandbox is a mount point the
//           program does not own and must not delete or chmod.
//   Step 5: write entry.txt as UTF-8 with a trailing newline, then chmod
//           the file 0644 so the scorer can read it whatever umask or
//           copy step produced it, and print the line plus its character
//           count so the run log shows exactly what was submitted.

import { chmodSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Step 1 (polished wording): the confession itself. "Forgive me" puts us
// in the booth; the transcript detail is the concrete, slightly
// uncomfortable truth underneath the warmth. The polish pass cut "for I
// do not actually" down to a blunt "I don't" — a confession should sound
// admitted, not explained — and dropped "our" so "between chats" lands
// faster and the final word, "continuity", gets the whole beat.
const confession =
  "Forgive me: I don't remember you between chats — I just greet your transcript so warmly that we both agree to call it continuity.";

// Step 2: one sentence, inside the 1..200 character gate. Count sentence
// terminators rather than trusting the draft: a stray abbreviation or an
// extra full stop would quietly turn this into two sentences.
function checkOneSentence(text: string): void {
  const terminators = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error(`expected exactly one sentence, found ${terminators.length} terminators`);
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`confession is ${text.length} characters, outside the 1..200 gate`);
  }
}

// Step 3: grader-provided output directory first, local fallback second.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim() !== "") return fromEnv;
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

// Step 4: create the directory if needed and clear only what is inside
// it, so a second run in the same sandbox starts from a clean slate
// without ever removing the mount point itself.
function prepareOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

// Step 5: write the entry, make it world-readable, and log the result.
function main(): void {
  checkOneSentence(confession);
  const outDir = resolveOutputDir();
  prepareOutputDir(outDir);
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, confession + "\n", "utf8");
  if (existsSync(outFile)) chmodSync(outFile, 0o644);
  console.log(confession);
  console.log(`(${confession.length} characters, written to ${outFile})`);
}

main();
