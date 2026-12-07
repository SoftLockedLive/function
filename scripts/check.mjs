// Checks site/ideas.js before a deploy: no duplicate ids, every row well-formed, and
// every combination of settings has ideas to pick from in each of the three slots.
// Run: node scripts/check.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const src = readFileSync(fileURLToPath(new URL("../site/ideas.js", import.meta.url)), "utf8");
const window = {};
new Function("window", src)(window);
const FX = window.FX;

const errors = [];
const seen = new Set();
const all = [];
for (const [list, slot] of [["DO", "do"], ["EAT", "eat"], ["END", "end"]]) {
  for (const row of FX[list]) {
    const [id, title, desc, n, vibe, cost, flags, tip] = row;
    if (row.length !== 8) errors.push(`${id}: expected 8 fields, got ${row.length}`);
    if (seen.has(id)) errors.push(`${id}: duplicate id`);
    seen.add(id);
    if (!/^[2-5][2-5]$/.test(n) || n[0] > n[1]) errors.push(`${id}: bad people "${n}"`);
    if (!"chb".includes(vibe) || vibe.length !== 1) errors.push(`${id}: bad vibe "${vibe}"`);
    if (![0, 1, 2].includes(cost)) errors.push(`${id}: bad cost ${cost}`);
    if (/[^DBMLWS]/.test(flags)) errors.push(`${id}: unknown flag in "${flags}"`);
    if (flags.includes("B") && flags.includes("M")) errors.push(`${id}: both B and M`);
    if (flags.includes("B") && flags.includes("D")) errors.push(`${id}: boys-only idea marked for dates`);
    if (!title || !desc || typeof tip !== "string") errors.push(`${id}: missing text`);
    all.push({ id, slot, min: +n[0], max: +n[1], vibe, cost, flags });
  }
}

// Smallest pool with nothing relaxed, across every setting and season.
let worst = { size: Infinity };
const thin = [];
for (const season of ["", "W", "S"])
  for (const mode of ["hang", "date"])
    for (const people of mode === "date" ? [4] : [2, 3, 4, 5])
      for (const huzz of mode === "date" ? [true] : [false, true])
        for (const vibe of ["c", "h"])
          for (const budget of [0, 1, 2])
            for (const slot of ["do", "eat", "end"]) {
              const size = all.filter((i) => {
                if (i.slot !== slot) return false;
                const s = i.flags.includes("W") ? "W" : i.flags.includes("S") ? "S" : "";
                if (s && s !== season) return false;
                if (people < i.min || people > i.max) return false;
                if (mode === "date") { if (!i.flags.includes("D")) return false; }
                else if (huzz ? i.flags.includes("B") : i.flags.includes("M")) return false;
                if (i.vibe !== "b" && i.vibe !== vibe) return false;
                if (budget === 0) return i.cost === 0;
                if (budget === 1) return i.cost <= 1;
                return slot === "end" || i.cost >= 1;
              }).length;
              const combo = { season: season || "spring/fall", mode, people, huzz, vibe, budget, slot, size };
              if (size < worst.size) worst = combo;
              if (size < 3) thin.push(combo);
            }

console.log(`${all.length} ideas (${FX.DO.length} do, ${FX.EAT.length} eat, ${FX.END.length} end)`);
console.log("Smallest pool:", JSON.stringify(worst));
for (const t of thin) console.log("Thin (<3):", JSON.stringify(t));
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
if (worst.size === 0) { console.error("A combination has no ideas at all."); process.exit(1); }
