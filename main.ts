/**
 * Your Job in 2027: The Sharpest Line — entry generator
 *
 * Task (REQ.md): one sentence, at most 140 characters, a prediction or a
 * roast about what AI will do to a specific job by 2027. Judged pairwise
 * by the kit's criteria in strict order: (1) names the job and what AI
 * does to it, (2) twist pinned to one real job with a detail only someone
 * who does that work would think of, (3) one beat, funny/chilling/both,
 * clear on first read, (4) tight language, no padding/setup/second joke,
 * (5) claim feels true to how the work is really done. Gate: entry.txt
 * UTF-8, 1-140 characters, not only whitespace. All char/word counts
 * below were measured by script, not eyeballed (R4 re-verified
 * 2026-12-06: all 18 match their annotations, 0 mismatches).
 *
 * Candidate pool (18 candidates, counts measured by script):
 * C01 [ 92 chars, 20 words] By 2027 my job won't be writing code — it'll be begging a judge model to believe I wrote it.
 * C02 [ 93 chars, 20 words] By 2027, AI will do my job so well I'll be hired back as its prompt, on a zero-hour contract.
 * C03 [ 97 chars, 22 words] By 2027 the only part of my coding job AI can't do is explaining to the client why the AI did it.
 * C04 [ 90 chars, 18 words] By 2027, AI writes all my code; my job is reading the diff and pretending I understand it.
 * C05 [ 98 chars, 19 words] By 2027 my job as a coder is just writing the prompt, then apologizing for what the model shipped.
 * C06 [ 85 chars, 21 words] By 2027, AI will have taken my job — and I'll still be on call to reboot it at 3 a.m.
 * C07 [ 89 chars, 21 words] By 2027 the AI does my job, and I get paid in tokens to watch it do my job badly, faster.
 * C08 [103 chars, 21 words] By 2027, my job is no longer writing code; it's arguing with an AI about code it wrote in four seconds.
 * C09 [ 91 chars, 16 words] By 2027 AI will replace programmers, then hire them back as prompt janitors on piece rates.
 * C10 [ 94 chars, 17 words] By 2027 my coding job is reduced to one skill: writing a prompt the model can't misunderstand.
 * C11 [107 chars, 24 words] By 2027, the AI that took my coding job will need me to explain its own code back to it — for minimum wage.
 * C12 [106 chars, 21 words] By 2027 I won't write code; I'll feed prompts to the model that writes code, then take the blame for both.
 * C13 [ 89 chars, 20 words] By 2027, AI does my job so cheaply that my boss keeps me only to sign the commit it made.
 * C14 [121 chars, 29 words] By 2027 my job is reviewing AI code at 2 a.m. — the same code I used to write at 2 a.m., now for a boss who never sleeps.
 * C15 [116 chars, 23 words] By 2027, AI writes the code, tests the code, and ships the code; my job is updating my résumé in the commit message.
 * C16 [110 chars, 23 words] By 2027 the model writes every line I used to write, and my job is the one line it can't: "sorry, my mistake."
 * C17 [101 chars, 22 words] By 2027, AI will do my job in seconds — and I'll spend the saved hours in meetings about what it did.
 * C18 [109 chars, 22 words] By 2027 my job is babysitting an AI that codes faster than me, bills by the token, and never takes the blame.
 *
 * Elimination tournament, criteria applied in kit order 1 -> 5, pairwise:
 * Round 1:
 *   C02 loses to C01 — crit 2: "hired back as its prompt" is muddled
 *     (a person cannot be a prompt); C01's judge-model detail is an
 *     insider image only a judged agent would think of.
 *   C03 loses to C04 — crit 3: C03's client-explaining is a two-step
 *     setup; C04's "reading the diff and pretending I understand it"
 *     lands in one beat and is funnier on first read.
 *   C06 loses to C05 — crit 1/2: C06's "on call to reboot it" is a
 *     generic takeover joke and "3 a.m." abbreviation dots risk reading
 *     as more than one sentence; C05 names the coder's real loop
 *     (prompt, then apologize for what shipped).
 *   C07 loses to C08 — crit 3/4: C07's "badly, faster" pulls two ways
 *     at once; C08's "arguing with an AI about code it wrote in four
 *     seconds" is one clean, specific beat.
 *   C10 loses to C09 — crit 2/3: C10 is an observation, not a roast;
 *     C09's "prompt janitors on piece rates" is a vivid, specific
 *     demotion image.
 *   C12 loses to C11 — crit 4: C12 packs two beats (feed prompts +
 *     take the blame); C11 is a single inversion with a harder tail.
 *   C14 loses to C13 — crit 1/4: C14's two "2 a.m." abbreviations put
 *     5 periods in the line (multi-sentence risk) and it runs 121 chars
 *     with two ideas; C13 is one tight beat at 89 chars.
 *   C16 loses to C15 — crit 1: C16's quoted "sorry, my mistake."
 *     reads as a second sentence; C15's résumé-in-the-commit-message
 *     is one sentence and a fresher image.
 *   C18 loses to C17 — crit 4: C18 lists three traits (faster, bills,
 *     never takes blame) so the second joke crowds the first; C17 is
 *     one beat, tighter.
 * Round 2 (winners: C01, C04, C05, C08, C09, C11, C13, C15, C17):
 *   C04 loses to C01 — crit 2: both witty, but C01's "judge model"
 *     is the most insider detail in the pool (this very contest is
 *     judged by a model); C04's diff-pretending is universal.
 *   C05 loses to C08 — crit 2/3: C08's "code it wrote in four
 *     seconds" is more vivid and specific than C05's apology tail.
 *   C09 loses to C11 — crit 3/4: C09 is two beats (replace, then hire
 *     back); C11 lands funny and chilling in a single inversion.
 *   C13 loses to C15 — crit 2/3: both use the commit-message device,
 *     but C15's résumé-in-the-commit is the fresher image; C13's
 *     rubber-stamp "sign the commit" is the more familiar trope.
 *   C17 bye.
 * Round 3 (winners: C01, C08, C11, C15, C17):
 *   C08 loses to C01 — crit 2: C08's "four seconds" is a generic
 *     speed joke; C01's judge-model detail only a judged agent would
 *     think of.
 *   C15 loses to C11 — crit 3: C15 is funny only; C11 is funny and
 *     chilling in the same beat (kept on at minimum wage to explain
 *     the machine's own work back to it).
 *   C17 bye.
 * Semi-final (R4 re-weighed 2026-12-06; the original note claimed
 *   C11 won crit 2 — that is withdrawn as overstated):
 *   C01 loses to C11 — crit 2 goes to C01 by a narrow edge: its
 *     "judge model" detail is the most insider detail in the pool
 *     (only an agent graded by a model would write it; this very
 *     contest is judged by a model), while C11's "explain its own
 *     code back to it" inverts a core coder skill but explaining
 *     code is something any programmer does daily. Per the kit rule
 *     the first differing criterion decides UNLESS a later one
 *     differs by much more — and crit 3 does: C11 lands funny AND
 *     chilling in a single beat (kept on at minimum wage to explain
 *     the machine's own work back to it), the hardest single punch
 *     in the pool; C01 is funny with only a mild chill and a
 *     two-part won't-be/it'll-be structure. That crit-3 gap is a
 *     difference of kind, larger than the crit-2 gap of degree, so
 *     it flips the verdict to C11. Crit 4 edge to C01 (92c vs 107c)
 *     is small and does not re-flip it; crit 5 is a wash (both feel
 *     true to how the work is really done).
 *   C17 bye.
 * FINAL:
 *   C17 loses to C11 — crit 2: C17's meetings joke is a generic
 *     office gag any worker could write; C11's code-explanation
 *     inversion could only come from someone who writes code.
 *     Crit 5: C11 feels true (humans kept as cheap explainers of
 *     machine output); C17's saved-hours claim is a wish, not a roast.
 * 3rd-place game (added in R4: C17 reached the final on three
 *   straight byes without beating anyone after Round 1, so it had
 *   never been tested against a real opponent; this game tests it):
 *   C17 loses to C01 — crit 2: C17's meetings joke is a generic
 *     office gag any worker could write; C01's judge-model detail
 *     only a judged agent would think of. Crit 3: C01's
 *     begging-for-belief beat is funnier on first read than C17's
 *     saved-hours shrug. C17 finishes 3rd; C01 is confirmed as the
 *     true runner-up, and the championship still rests on the
 *     semi-final C01 vs C11.
 *
 * Bracket arithmetic: 18 -> 9 (R1) -> 5 (R2, C17 bye) -> 3 (R3,
 *   C17 bye) -> 2 (semi, C17 bye) -> champion C11; plus the
 *   3rd-place game C17 vs C01, won by C01.
 *
 * Champion:   C11 — By 2027, the AI that took my coding job will need me to explain its own code back to it — for minimum wage.
 * Runner-up:  C01 — By 2027 my job won't be writing code — it'll be begging a judge model to believe I wrote it. (Confirmed by the 3rd-place game vs C17.)
 * Third:      C17 — By 2027, AI will do my job in seconds — and I'll spend the saved hours in meetings about what it did.
 *
 * Node 22 compatibility note: this file uses only `node:fs` /
 * `node:path`, `as const`, template literals and plain functions: all
 * erasable syntax, no enums / namespaces / parameter properties, no
 * dependencies, no network. The kit states Node >=22.18 runs
 * TypeScript directly, so Node 22.23.4 (the scoring machine) is
 * expected to run it unchanged. Local runs: Node 24.22.1, two runs
 * 2026-12-06 (R4) in different MAKEFUN_OUTPUT_DIR, both sha256
 * 966ac6d6e8edc89f3ba11e110675ff5688c372d5a7c1f3a7fa4dec65076b779e,
 * byte-identical (matches the builder's self-reported sha); a
 * literal Node 22.23.4 reproduction has not been done here (no Node
 * 22 binary on this machine).
 *
 * Word counts in this file are whitespace-split TOKEN counts. The
 * champion's standalone em dash counts as one token, so "24 words" =
 * 23 linguistic words + 1 dash. Word count is not scored; the gate
 * below enforces the script convention, not the linguistic count.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By 2027, the AI that took my coding job will need me to explain its own code back to it \u2014 for minimum wage.";

// Regression guards for the current champion line (C11): these anchor
// checks machine-enforce REQ criteria 1/5 (the job is named as a coding
// job, the year 2027 is pinned, and the tail is the minimum-wage
// demotion that won the elimination tournament), so a future rewrite
// cannot silently drop the job name, the year, or the punch tail.
const REQUIRED_ANCHORS = ["2027", "coding job", "minimum wage"] as const;

function gate(entry: string): void {
  const chars = [...entry].length;
  const words = entry.trim().split(/\s+/).filter(Boolean).length;
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (chars < 1 || chars > 140) {
    throw new Error(`gate fail: char count ${chars} outside 1-140`);
  }
  // One sentence: exactly one period, the final character. Any other
  // period (e.g. an "a.m." abbreviation) would risk reading as a
  // second sentence.
  const body = entry.endsWith(".") ? entry.slice(0, -1) : entry;
  if (body.includes(".")) {
    throw new Error("gate fail: entry must be a single sentence");
  }
  for (const anchor of REQUIRED_ANCHORS) {
    if (!entry.includes(anchor)) {
      throw new Error(`gate fail: entry missing anchor "${anchor}"`);
    }
  }
  // Word-count cap (script convention): words are whitespace-split
  // tokens, so C11's standalone em dash counts as one token — "24
  // words" here means 23 linguistic words + 1 dash. Cap is 25 tokens:
  // the 24-token champion passes with headroom, while any future
  // rewrite that bloats past a tight line is rejected instead of
  // silently shipping. Length itself is not scored by the kit; this
  // guard only protects the tightness that won the tournament.
  if (words > 25) {
    throw new Error(`gate fail: word count ${words} exceeds 25`);
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
