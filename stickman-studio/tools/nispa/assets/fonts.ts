/**
 * SOUL STICKMAN STUDIO — local fonts (offline, no Google Fonts network calls).
 * Files live in public/fonts/ (from @fontsource, SIL OFL). Each family keeps the
 * same name the original kits used, so their components work unchanged.
 * Arabic / Darija: use FONT_AR.title (Lalezar) and FONT_AR.body (Cairo).
 */
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

type Face = { family: string; file: string; weight: string; range?: string };

const ARABIC_RANGE = "U+0600-06FF, U+0750-077F, U+0870-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200E";

const FACES: Face[] = [
  { family: "Anton", file: "anton-latin-400-normal.woff2", weight: "400" },
  { family: "Montserrat", file: "montserrat-latin-900-normal.woff2", weight: "900" },
  ...["500", "700", "800"].map((w) => ({ family: "JetBrains Mono", file: `jetbrains-mono-latin-${w}-normal.woff2`, weight: w })),
  { family: "Permanent Marker", file: "permanent-marker-latin-400-normal.woff2", weight: "400" },
  { family: "Bangers", file: "bangers-latin-400-normal.woff2", weight: "400" },
  ...["600", "800", "900"].map((w) => ({ family: "Barlow Condensed", file: `barlow-condensed-latin-${w}-normal.woff2`, weight: w })),
  ...["500", "700", "800"].map((w) => ({ family: "Inter", file: `inter-latin-${w}-normal.woff2`, weight: w })),
  ...["600", "800", "900"].flatMap((w) => [
    { family: "Cairo", file: `cairo-latin-${w}-normal.woff2`, weight: w },
    { family: "Cairo", file: `cairo-arabic-${w}-normal.woff2`, weight: w, range: ARABIC_RANGE },
  ]),
  { family: "Lalezar", file: "lalezar-latin-400-normal.woff2", weight: "400" },
  { family: "Lalezar", file: "lalezar-arabic-400-normal.woff2", weight: "400", range: ARABIC_RANGE },
];

let started = false;
export const loadStudioFonts = () => {
  if (started) return;
  started = true;
  for (const f of FACES) {
    loadFont({
      family: f.family,
      url: staticFile(`fonts/${f.file}`),
      weight: f.weight,
      ...(f.range ? { unicodeRange: f.range } : {}),
    }).catch((e) => console.error("font failed", f.file, e));
  }
};
loadStudioFonts();

export const FONT_AR = {
  title: "Lalezar, Cairo, sans-serif",
  body: "Cairo, sans-serif",
};
