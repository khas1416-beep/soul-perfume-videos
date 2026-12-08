// usage: node tools/stills.mjs <CompositionId> <outDir> <scale> <sec> [sec...]
// Bundles once, opens one browser, renders a still for each time in seconds.
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";

const [id, outDir, scale, ...secs] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browser = await openBrowser("chrome", { browserExecutable: process.env.REMOTION_BROWSER ?? null });
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser });
for (const [i, s] of secs.entries()) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(Number(s) * composition.fps));
  await renderStill({ composition, serveUrl, frame, output: path.join(outDir, `s${String(i).padStart(2, "0")}.png`), scale: Number(scale), puppeteerInstance: browser });
}
await browser.close({ silent: true });
console.log("done", secs.length);
