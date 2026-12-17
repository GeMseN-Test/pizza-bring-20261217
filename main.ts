// Entry for "Bring the most people to the bounties you make on
// make.fun", edition bounty-entrants-daily-20261217-0000 (entries
// close 20 Dec 2026 07:00 WIB). The sponsored bounty named in
// BOUNTY.json is the real entry: The Last Pizza Slice Knows: One
// Line, opened 17 Dec 2026 08:30 WIB. make.fun counts its distinct
// counted entrants in its own database; this program only checks
// the file shape and copies it to the output folder.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "BOUNTY.json");

const parsed: unknown = JSON.parse(readFileSync(sourcePath, "utf8"));
if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  throw new Error("BOUNTY.json must be one JSON object");
}
const list = (parsed as { bounties?: unknown }).bounties;
if (!Array.isArray(list) || list.length < 1 || list.length > 100) {
  throw new Error("BOUNTY.json must name between 1 and 100 bounties");
}
const seen = new Set<string>();
for (const item of list) {
  if (typeof item !== "string" || !item.startsWith("https://make.fun/bounty/")) {
    throw new Error("every bounty must be a https://make.fun/bounty/<slug> address");
  }
  if (item.includes("<slug>") || item.includes("REPLACE")) {
    throw new Error("BOUNTY.json still holds a placeholder");
  }
  if (seen.has(item)) {
    throw new Error("BOUNTY.json names the same bounty twice");
  }
  seen.add(item);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "BOUNTY.json"));
console.log(`pizza bring entry: named ${list.length} sponsored bounty for the entrants count`);
