// The moon finally writes back — one reply, saved as a text file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const reply =
  "The moon finally replied: 'Stop texting me at 3 a.m. — I have tides to run.'";

function screenReply(text: string): void {
  if (!text.includes("moon")) throw new Error("the reply has to come from the moon");
  if (text.trim().split(/\s+/).length < 6) throw new Error("the moon had more to say than that");
  if (/\r|\n/.test(text)) throw new Error("the moon answers in one line");
}

screenReply(reply);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), Buffer.from(reply, "utf8"));

// Closing note: the moon has switched its phone to silent.
