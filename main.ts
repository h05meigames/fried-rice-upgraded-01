// fried-rice-upgraded-01 — writes one original fried-rice recipe to /output/entry.txt
// Node 22 stdlib only. No network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `SMOKY MISO-BROWN BUTTER FRIED RICE (2 servings)
RICE: 3 cups cold day-old jasmine rice.
SAUCE: 1 tbsp soy, 1 tbsp miso, 1 tsp dark soy, 1 tsp rice vinegar, 1 tsp honey, 1/2 tsp sesame oil.
PROTEIN: 150 g chicken thigh, 1 cm dice, in soy + cornstarch, 1 tsp each.
VEG: 100 g peas, 1 carrot, 3 spring onions.
EGG: 2 eggs, beaten, salted. AROMATICS: 3 garlic cloves sliced, 1 tbsp ginger, 1 chilli sliced.
1. Wok HIGH 2 min till smoking; fry chicken, 1 tbsp oil, 3 min; set aside.
2. Brown 20 g butter 1 min, medium; fry garlic, ginger, chilli 30 sec.
3. Add rice, press flat, leave 2 min untouched for a crust; toss.
4. Sauce round the wok edge; toss 1 min. Scramble eggs 45 sec in a corner; fold in chicken, peas, carrot; toss 1 min HIGH; spring onions to finish.
VARIATIONS: (1) Prawns for chicken, in at step 4. (2) Gochujang for miso, skip honey.
TIPS: (1) Day-old rice, cold — fresh rice clumps. (2) Don't stir the crust — stillness makes the smoke. (3) Sauce round the edge, never on the rice.`;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (() => {
    try {
      mkdirSync("/output", { recursive: true });
      return "/output";
    } catch {
      return join(process.cwd(), "output");
    }
  })();

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to ${join(outDir, "entry.txt")}`);
