// A Poem for the Last Message You Never Sent — make.fun entry.
// Writes one English poem to /output/entry.txt. No network, no other files.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const POEM = `I set the words for 7:00 a.m. Thursday
to arrive while I was asleep,
before I could stop them.

It was me who told Mum you were pregnant, not Tess. I'm sorry, Jo.

Alarm at 6:58. Two minutes
is a long hallway. The app said
Sending in 1 min.
At 6:59 I pressed
Cancel.
It asked if I was sure.
I was sure.

At 7:04 you sent the group chat
your first loaf, risen crooked,
four exclamation marks.
I gave it a heart.

The sentence lives in my Notes now,
between bin day Tues and oat milk.
Every Tuesday I drag the bins out.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");

// Gate self-check: UTF-8 text, 1-1000 characters, not only whitespace.
// Character count is in Unicode code points, matching the sealed scorer.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== POEM) throw new Error("read-back mismatch");
const chars = [...back].length;
if (chars < 1 || chars > 1000) throw new Error("length gate");
if (back.trim().length === 0) throw new Error("whitespace gate");
if (back.includes("\r")) throw new Error("line-ending gate");
console.log(`entry.txt written: ${chars} chars, ${Buffer.byteLength(back, "utf8")} bytes`);
