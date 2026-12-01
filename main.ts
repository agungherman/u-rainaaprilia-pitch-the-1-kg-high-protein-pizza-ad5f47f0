// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// The program writes one short pitch (1-600 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The recipe, in grams. Everything adds up to exactly 1 kg,
// and the protein in each part adds up to about 130 g.
const DOUGH_YOGURT_G = 300; // Greek yogurt, ~10 g protein / 100 g
const DOUGH_FLOUR_G = 300; // self-raising flour, ~10 g protein / 100 g
const SAUCE_G = 120; // tomato passata
const MOZZARELLA_G = 150; // low-fat mozzarella, ~22 g protein / 100 g
const CHICKEN_G = 130; // grilled chicken breast, ~31 g protein / 100 g

// The pitch itself: one short text that makes the case for the
// 1 kg high-protein pizza — what goes in it, how a whole kilo
// still lands a high protein count, and why it is worth baking.
const pitchLines: string[] = [
  "One kilo of pizza. Around 130 g of protein. No protein powder, no weird dough.",
  "",
  "Mix 300 g Greek yogurt with 300 g self-raising flour and knead a soft dough — the base alone carries 60 g of protein.",
  "Roll it out, spread 120 g tomato passata, then load 150 g stretchy low-fat mozzarella and 130 g seasoned grilled chicken.",
  "Bake at 220°C for 12–15 minutes until the crust is golden and the cheese bubbles.",
  "",
  "A whole kilo of proper pizza — crisp base, tangy sauce, melty cheese, juicy chicken — that eats like a Friday-night treat and fuels like a gym meal. Bake it tonight.",
];

const pitch = pitchLines.join("\n");

// The gate: entry.txt must be UTF-8 text of 1 to 600 characters.
if (pitch.length < 1 || pitch.length > 600) {
  throw new Error(`pitch is ${pitch.length} chars, must be 1-600`);
}

// The recipe must weigh exactly one kilo.
const totalGrams =
  DOUGH_YOGURT_G + DOUGH_FLOUR_G + SAUCE_G + MOZZARELLA_G + CHICKEN_G;
if (totalGrams !== 1000) {
  throw new Error(`recipe weighs ${totalGrams} g, must be 1000 g`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), pitch, "utf8");
console.log(`wrote entry.txt: ${pitch.length} chars, ${totalGrams} g recipe`);
