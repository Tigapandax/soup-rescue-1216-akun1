// thinking: The only credible fix is lowering salt concentration: remove part of the salty broth (saved, not wasted), replace with unsalted liquid, then add unsalted bulk that absorbs seasoned broth. Acid and fat only rebalance perception, so they come last and are labelled as such. No potato-absorbs-salt myth.
// thinking_revised: First draft was 122 words and failed the 120-word gate in self-test, so steps 1-2 were tightened without dropping quantities, timings, or the freeze-the-broth no-waste move; retest passes at 113 words.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Save the Oversalted Soup (20-Minute Rescue)
1. Stop salting. Ladle 1/3 of broth into a jar; freeze as future diluted base—nothing wasted. (2 min)
2. Replace with same volume of hot unsalted water or stock. Stir, taste; still salty, repeat once with 1 cup. (3 min)
3. Add 1 diced potato or 1/2 cup rinsed rice/lentils plus a handful of frozen peas. Simmer 10 minutes until just tender, topping up water if thick.
4. Off the heat, add 1 tsp lemon juice or vinegar and 1 tbsp olive oil or butter. Taste before any more salt.
Why it works: dilution plus more unsalted volume lowers salt concentration; acid and fat only rebalance flavour.`;

const chars = entry.length;
const words = entry.trim().split(/\s+/).length;
if (chars < 1 || chars > 780) throw new Error(`char gate failed: ${chars}/780`);
if (words > 120) throw new Error(`word gate failed: ${words}/120`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`chars=${chars} words=${words}`);
