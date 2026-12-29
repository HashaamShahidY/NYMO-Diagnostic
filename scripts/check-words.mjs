/* Wording rules from the brief, tested on the built pages (run `npm run build` first).
   1. Imaging: no page says that NYMO stores, views or sends medical images, or connects to equipment.
   2. Screening and tests: no promises about finding illness, no fear, no "health MOT" language.
   3. The software never reads scans, interprets results or decides who is tested. */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
const root = join(process.cwd(), ".next", "server", "app");
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith(".html")) files.push(p); } })(root);
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<(?:img|meta)[^>]*?(?:alt|content)="([^"]*)"[^>]*>/g, " $1 ").replace(/<[^>]+>/g, " ").replace(/&#x27;|&rsquo;|’/g, "'").replace(/\s+/g, " ");
// The brief's own question and answer about images: the only place the subject may come up
const APPROVED = [/Can it store or display medical images\?/g, /We will explain how NYMO works alongside your imaging system\./g, /NYMO is not an imaging system/g];
const RULES = [
  ["imaging", /DICOM|\bPACS\b|\b(stor|view|send|display|shar|upload|receiv)\w* (the |your |medical |patient )*(images|scans\b|x-rays)|(medical|scan) images?|image (viewer|storage|archive)|(connect|link|integrat)\w* (to|with) (your )?(scanner|imaging (equipment|machine|system)|ultrasound machine)/i],
  ["screening", /detect\w*|peace of mind|full[- ]body|catch (it|problems|disease)|too late|more thorough|\bMOT\b|inside out|early warning|spot (disease|cancer|problems)|prevent (disease|illness)|life-?saving|reassur|guarantee|worry-free/i],
  ["software decides", /\bAI (reads|interprets|diagnoses|detects|finds)|NYMO (diagnoses|interprets|decides|reads (scans|results))|automatic(ally)? (diagnos|interpret|justif|approv)/i],
  ["service", /\b(book|get|order) your (scan|test|blood test|screening) (today|now|with us)|our (scans|blood tests|sonographers|phlebotomists|radiographers)\b/i],
  ["left over", /men's health clinic|testosterone|hormone|prescri(be|ption)|pharmac/i],
];
if (files.length < 15) { console.error(`Only ${files.length} built pages found: run "npm run build" first.`); process.exit(1); }
let bad = 0;
for (const p of files) {
  const t = APPROVED.reduce((s, a) => s.replace(a, " "), text(readFileSync(p, "utf8")));
  for (const [name, rule] of RULES) { const m = t.match(rule); if (m) { bad++; console.error(`${relative(root, p)} [${name}]: "${t.slice(Math.max(0, m.index - 40), m.index + 60).trim()}"`); } }
}
console.log(`${files.length} pages checked, ${bad} problem${bad === 1 ? "" : "s"}.`);
process.exit(bad ? 1 : 0);
