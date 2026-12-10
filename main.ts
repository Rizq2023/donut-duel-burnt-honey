import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const recipe = [
  "Burnt-Honey Cardamom Donuts, Salted Brown-Butter Glaze: 12, 2h15",
  "Dough: 500g bread flour, 7g instant yeast, 40g sugar, 8g salt, 3g cardamom, 180g milk (38C), 100g eggs, 30g honey, 60g soft butter. Glaze: 220g icing sugar, 70g butter, 45g milk, 10g honey, 5g lemon, 2g salt. Oil: 1.5L neutral.",
  "1. Mix dry; add milk, eggs, honey, mix 2min, rest 10min. Knead 6min, add butter 15g at a time, knead 4min to smooth, tacky, windowpane-thin.",
  "2. Proof covered 60-75min at 24C, doubled; a floured dent fills halfway.",
  "3. Roll 12mm, cut 12 rings, 8cm with 3cm holes. On oiled parchment proof 30-40min, puffy and jiggling; dent springs back slowly.",
  "4. Oil 170C, never 180C: honey scorches fast (dark shell, raw centre). Fry 3 at once, 60-75sec/side, to deep amber, pale ring, centre 88C; under 165C they drink oil. Drain 2min.",
  "5. Brown 70g butter 3-4min to hazelnut flecks, whisk hot into glaze to a 3-sec ribbon. Dip warm tops once, set 10min. Cardamom, burnt honey, salt: eat warm, glaze still crackling.",
].join("\n") + "\n";

if (recipe.trim().length === 0) throw new Error("recipe is blank");
if (recipe.length > 1000) throw new Error(`recipe too long: ${recipe.length}`);
for (const line of recipe.split("\n")) {
  if (line !== line.trimEnd()) throw new Error("trailing whitespace in recipe");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== recipe) throw new Error("read-back does not match recipe");
if (written.length < 900) throw new Error("recipe suspiciously short");
