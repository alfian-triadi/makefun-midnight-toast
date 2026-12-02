// Midnight Soy-Honey Butter Toast — entry for make.fun's
// "The Midnight Toast Recipe Contest".
//
// The program writes one short toast recipe to /output/entry.txt:
// one slice of bread, at most four ordinary pantry ingredients,
// steps a first-time cook can follow in minutes.
//
// The recipe: salty-sweet soy-honey glaze melting into hot
// buttered toast, finished with toasted sesame crunch — a
// surprising pantry twist that still tastes like midnight comfort.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `Midnight Soy-Honey Butter Toast

Toast one thick slice of white bread until golden and crackling at the edges. Spread on 1 tbsp soft salted butter, then drizzle 1 tsp honey and 1/2 tsp soy sauce — the salty-sweet glaze melts into the warm crumb. Scatter a pinch of toasted sesame seeds for crunch. Eat at once, while the butter pools and the toast still sings.

Sweet, salty, buttery, with a whisper of umami — a midnight snack that tastes like a secret.`;

// The grader runs the entry in a sandbox where /output is the
// artifact directory. OUTPUT_PATH exists only so the recipe can
// be checked locally without touching the sandbox path.
const OUTPUT_PATH =
  process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  const text = RECIPE.trim() + "\n";
  if (text.length === 0 || text.length > 600) {
    throw new Error(
      `entry must be 1-600 characters, got ${text.length}`,
    );
  }
  // The brief is strict: one slice of bread, at most four pantry
  // ingredients. Fail loudly here rather than shipping a recipe
  // that drifted out of the brief.
  const mustContain = [
    "one thick slice",
    "butter",
    "honey",
    "soy sauce",
    "sesame",
  ];
  for (const phrase of mustContain) {
    if (!text.toLowerCase().includes(phrase)) {
      throw new Error(`recipe is missing required phrase: ${phrase}`);
    }
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
