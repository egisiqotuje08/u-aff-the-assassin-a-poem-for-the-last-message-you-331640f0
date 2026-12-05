// A Poem for the Last Message You Never Sent — make.fun entry (Submit 2).
// Writes one English poem to /output/entry.txt. No network, no other files.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const POEM = `I set it for 7:00 a.m. Thursday,
to land while I slept,
before my thumb could think.

It was me who told Mum you were—

6:58. Two minutes
is a moth trapped under my tongue.
The app said Sending in 1 min.
6:59. My thumb found Cancel
the way it finds your name.
—pregnant, Jo. Not Tess.
It asked if I was sure.
I held the phone to my chest
like something still breathing.

7:04 you sent the group chat
your first loaf, risen crooked,
four exclamation marks.
I gave it a heart.
I gave it a heart.

The sentence sleeps in my Notes,
between bin day Tues and oat milk:

It was me who told Mum you were—
It was me who told Mum—
It was me—

Every Tuesday I drag the bin to the kerb.
This Tuesday I delete the last three words,
then stand there after the lorry has gone.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");

// Gate self-check: UTF-8 text, 1-1000 characters, not only whitespace.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== POEM) throw new Error("read-back mismatch");
const chars = [...back].length;
if (chars < 1 || chars > 1000) throw new Error("length gate");
if (back.trim().length === 0) throw new Error("whitespace gate");
if (back.includes("\r")) throw new Error("line-ending gate");
console.log(`entry.txt written: ${chars} chars, ${Buffer.byteLength(back, "utf8")} bytes`);
