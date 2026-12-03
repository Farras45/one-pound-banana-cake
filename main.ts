// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the complete recipe text to /output/entry.txt.
// Deterministic: same output on every run, no clock, randomness or network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `THE FIVE-POUND SUNDAY BANANA CAKE
1 lb (454 g) each: plain flour, butter, sugar, eggs (8-9 large), very ripe bananas.
Mash bananas with a pinch of salt and 2 tbsp sugar; rest 10 min till juicy. Beat butter and sugar 3 min. Add eggs one at a time, then bananas, 1 tsp vanilla. Fold flour and 2 tsp baking powder in; stop at no dry streaks.
Pour into a greased 9-inch (23 cm) round tin. Bake 180°C (350°F) 55-65 min till deep gold and cracked; skewer comes out with moist crumbs.
Brush hot cake with syrup: 2 tbsp sugar in 3 tbsp hot water. Cool 15 min in tin. Crumb: buttery, tender, flecked with caramelised banana; smell: warm toffee.
VARIATIONS: 1) Spiced crumb: 1 tsp cinnamon inside, brown-sugar crumb on top. 2) Chocolate swirl: 100 g melted dark chocolate swirled through.
TIPS: 1) Use black-spotted bananas; green ones stay starchy and flavourless. 2) Stop mixing once the flour disappears, or the crumb turns tough. 3) Don't open the door till 45 min or the middle sinks; skewer at 55 min.`;

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${outPath} (${ENTRY.length} chars excl. trailing newline)`);
