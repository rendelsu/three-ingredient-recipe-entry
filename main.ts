import fs from "fs";
import path from "path";

process.umask(0o022);

const recipe = "Cheddar, eggs, sourdough: crisp 60g cheddar into a lacy frico in one pan, crack in 2 eggs, 90 seconds, slide it onto toast — yolk runs gold over the crunch.";

if (recipe.length > 160) {
  throw new Error("recipe exceeds 160 characters");
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(path.join(outDir, "entry.txt"), recipe, { mode: 0o644 });
