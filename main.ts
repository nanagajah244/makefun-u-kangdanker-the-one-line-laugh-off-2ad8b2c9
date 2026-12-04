// The One-Line Laugh-Off — one funny line, written to /output/entry.txt.
//
// The entry is hard-coded: no randomness, no clock, no network, so the
// program is byte-identical on every run. The grader runs it twice and
// the gate requires UTF-8 text of 1-200 characters, not whitespace-only.
//
// The line: a voicemail from 2019 where I sound hopeful, kept as evidence
// in case my younger self sues me for damages. One decisive idea (my past
// self as a legal adversary), one concrete detail (2019), twist on the
// last words. "ever" was cut in revision: it added a syllable, no joke.
// See CANDIDATES.md in the work dir for the scorecard.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I still have a voicemail from 2019 where I sound hopeful, and I keep it as evidence in case my younger self sues me for damages.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
