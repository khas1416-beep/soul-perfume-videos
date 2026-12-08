// Picks 3 unused ideas from 3 different categories for today and writes studio/queue/<date>.json.
// usage: node tools/daily-plan.mjs [YYYY-MM-DD]
import fs from "node:fs";
const date = process.argv[2] ?? new Date().toISOString().slice(0, 10);
const bank = JSON.parse(fs.readFileSync("studio/ideas.json", "utf8"));
const hist = JSON.parse(fs.readFileSync("studio/history.json", "utf8"));
const used = new Set(hist.done.map((d) => d.id));
for (const f of fs.readdirSync("studio/queue")) JSON.parse(fs.readFileSync(`studio/queue/${f}`, "utf8")).videos.forEach((v) => used.add(v.id));
// rotate categories by day so the mix changes
const cats = Object.keys(bank.categories);
const day = Math.floor(Date.parse(date) / 864e5);
const order = cats.map((_, i) => cats[(i + day) % cats.length]);
const videos = [];
for (const c of order) {
  if (videos.length === 3) break;
  const idea = bank.categories[c].find((x) => !used.has(x.id));
  if (idea) videos.push({ ...idea, category: c, status: "planned" });
}
if (videos.length < 3) console.warn("idea bank running low: add ideas to studio/ideas.json");
fs.writeFileSync(`studio/queue/${date}.json`, JSON.stringify({ date, videos }, null, 1));
console.log(JSON.stringify({ date, videos }, null, 1));
