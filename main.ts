// Rosy Citrus, After Coco: one short DIY perfume recipe inspired by
// Coco Mademoiselle's public notes. Writes it to entry.txt and exits.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Rosy Citrus, After Coco (10ml spray)
Need: 10ml glass spray bottle, funnel, 8ml perfumer's alcohol (or 190-proof vodka), 1ml distilled water, craft-store oils.
1. Base: patchouli 2 drops, vetiver 1, vanilla 3, white-musk fragrance oil 2.
2. Heart: May rose 4, jasmine 3, lychee fragrance oil 2. Swirl, cap, rest overnight. My trick: let this rosy core bloom before citrus can dull it.
3. Next day, top: Sicilian sweet orange 6, FCF bergamot 4. Add alcohol, then water; shake 20 seconds.
4. Rest 48 hours dark, shaking daily. One wrist spray: orange-bergamot sparkle, rose-jasmine-lychee heart, patchouli-vetiver-vanilla-musk dry-down.
Safety: patch-test 24h; avoid eyes/broken skin/flames; stop if irritated.
`;

// The gate wants UTF-8 text of 1 to 800 characters, not only white space.
if (recipe.trim().length === 0 || recipe.length > 800) {
  throw new Error(`recipe must be 1-800 characters, got ${recipe.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(recipe);
console.log(`(${recipe.length} characters)`);
