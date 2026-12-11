// FridgeChef NLP: ingredient extraction (named entity recognition) in the browser.
// No API key, no server. Steps:
//   1. Tokenize the text (keep character offsets so we can highlight the original words)
//   2. Normalize + lemmatize each token ("Eggs" -> "egg", "tomatoes" -> "tomato")
//   3. Gazetteer NER: longest match against a dictionary of foods (handles "bell pepper", "soy sauce")
//   4. Fuzzy matching with Levenshtein edit distance for typos ("tomatos", "brocoli")
//   5. Rule-based tags for QUANTITY, UNIT and MODIFIER words
//   6. Score recipes by how many of their ingredients you have

// Irregular plurals for the lemmatizer (step 3)
const IRREGULAR = { leaves: "leaf", potatoes: "potato", tomatoes: "tomato", knives: "knife",
  berries: "berries", peas: "peas", beans: "beans", oats: "oats", greens: "greens", noodles: "noodles",
  chickpeas: "chickpeas", prawns: "prawns", scallions: "scallion", wraps: "wrap", jalapenos: "jalapeno" };

// ---------- 1. Food gazetteer: surface form -> canonical ingredient ----------
// Each line: "canonical: synonym, synonym, ..." (the canonical name also counts as a synonym)
const FOOD_LIST = `
egg: eggs, egg white, egg yolk
rice: white rice, brown rice, jasmine rice, basmati rice, fried rice
onion: onions, red onion, yellow onion, white onion, sweet onion, shallot
green onion: scallion, scallions, green onions, spring onion
garlic: garlic clove, garlic cloves
tomato: tomatoes, cherry tomato, cherry tomatoes, roma tomato, grape tomatoes
canned tomato: canned tomatoes, diced tomatoes, crushed tomatoes, tomato sauce, marinara, pasta sauce
spinach: baby spinach
lettuce: romaine, iceberg, salad greens, mixed greens
kale
carrot: carrots, baby carrots
potato: potatoes, russet, yukon gold, sweet potato, sweet potatoes
bell pepper: bell peppers, red pepper, green pepper, yellow pepper
jalapeno: jalapenos, chili pepper
cucumber
zucchini
broccoli
cauliflower
mushroom: mushrooms
corn: sweet corn
peas: frozen peas, pea
green beans: green bean
cabbage
celery
avocado: avocados
lemon: lemons, lemon juice
lime: limes, lime juice
apple: apples
banana: bananas
berries: strawberries, blueberries, raspberries, strawberry, blueberry
chicken: chicken breast, chicken thighs, chicken thigh, rotisserie chicken, chicken breasts
ground beef: hamburger meat, ground meat, beef mince
steak: beef
pork: pork chop, pork chops
bacon
ham
sausage: sausages, chorizo, hot dog, hot dogs
turkey: ground turkey, deli turkey
tuna: canned tuna
salmon: fish
shrimp: prawns
tofu
beans: black beans, kidney beans, pinto beans, refried beans, chickpeas, garbanzo beans
cheese: cheddar, mozzarella, parmesan, swiss, feta, shredded cheese, cheese slices, american cheese, monterey jack, pepper jack
cream cheese
butter
milk: whole milk, oat milk, almond milk
heavy cream: cream, half and half
yogurt: greek yogurt
sour cream
bread: toast, sandwich bread, bagel, bagels, english muffin
tortilla: tortillas, wraps, wrap, flour tortilla, corn tortilla
pasta: spaghetti, penne, macaroni, noodles, linguine, fettuccine, rotini, elbow macaroni
ramen: instant noodles, cup noodles, ramen noodles
flour
oats: oatmeal, rolled oats
peanut butter
jelly: jam
honey
soy sauce
hot sauce: sriracha
salsa
ketchup
mayo: mayonnaise
mustard
cilantro: coriander
basil
parsley
ginger
broth: chicken broth, vegetable broth, stock, chicken stock
coconut milk
`;

// Words that are not food but are part of the sentence (used for QUANTITY / UNIT / MODIFIER tags)
const QUANTITY_WORDS = new Set(["a", "an", "one", "two", "three", "four", "five", "six", "seven", "eight",
  "nine", "ten", "eleven", "twelve", "half", "some", "few", "couple", "dozen", "several", "lots",
  "little", "bit", "handful", "leftover-ish", "whole", "quarter", "lot"]);
const UNIT_WORDS = new Set(["cup", "can", "bag", "box", "bottle", "jar", "lb", "pound", "oz", "ounce",
  "gram", "g", "kg", "slice", "clove", "stick", "pack", "package", "carton", "bunch", "head", "container",
  "tbsp", "tsp", "tablespoon", "teaspoon", "loaf", "block", "piece", "tub", "packet"]);
const MODIFIER_WORDS = new Set(["leftover", "frozen", "fresh", "cooked", "raw", "shredded", "sliced",
  "chopped", "canned", "old", "stale", "wilted", "expired", "ripe", "overripe", "day-old", "boiled",
  "grilled", "roasted", "diced", "dried", "spicy", "plain", "sad", "soggy", "opened"]);
// Multi-word modifier phrases
const MODIFIER_PHRASES = ["about to go bad", "going bad", "about to expire", "almost gone", "half used",
  "from last night", "from yesterday", "on its last legs"];
// Pantry staples we assume everyone has (not counted as "missing")
const STAPLES = new Set(["salt", "pepper", "oil", "water", "sugar"]);

// Build the gazetteer: phrase (array of lemmas joined with spaces) -> canonical
const GAZETTEER = new Map();
let MAX_PHRASE_LEN = 1;
for (const line of FOOD_LIST.trim().split("\n")) {
  const [canon, rest] = line.split(":").map(s => s && s.trim());
  const forms = [canon, ...(rest ? rest.split(",").map(s => s.trim()) : [])];
  for (const f of forms) {
    const key = f.toLowerCase().split(/\s+/).map(lemmatize).join(" ");
    GAZETTEER.set(key, canon);
    MAX_PHRASE_LEN = Math.max(MAX_PHRASE_LEN, key.split(" ").length);
  }
}
// Single-word keys, used for fuzzy matching
const SINGLE_KEYS = [...GAZETTEER.keys()].filter(k => !k.includes(" "));

// ---------- 2. Tokenizer ----------
// Returns tokens with their start/end offsets in the original string.
function tokenize(text) {
  const tokens = [];
  const re = /\d+\/\d+|\d+(\.\d+)?|[A-Za-zÀ-ÿ]+(?:[-'][A-Za-zÀ-ÿ]+)*/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    tokens.push({ text: m[0], start: m.index, end: m.index + m[0].length });
  }
  return tokens;
}

// ---------- 3. Lemmatizer (simple rule-based plural -> singular) ----------
function lemmatize(word) {
  const w = word.toLowerCase().replace(/'s$/, "");
  if (IRREGULAR[w]) return IRREGULAR[w];
  if (w.length <= 3) return w;
  if (w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (/(ches|shes|xes|sses|oes)$/.test(w)) return w.slice(0, -2);
  if (w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us")) return w.slice(0, -1);
  return w;
}

// ---------- 4. Levenshtein edit distance (for typos) ----------
function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}
// Common words that look like foods to a fuzzy matcher ("money" vs "honey")
const NOT_FOOD = new Set(["money", "floor", "break", "dream", "belly", "about", "there", "their", "think",
  "which", "would", "could", "should", "these", "those", "other", "maybe", "still", "really", "stuff",
  "thing", "kinda", "sorta", "fridge", "kitchen", "dinner", "lunch", "tonight", "night", "today", "while",
  "where", "something", "anything", "nothing", "store", "eaten", "until", "again", "going", "gonna",
  "never", "always", "extra", "freezer", "pantry", "bottom", "shelf", "drawer", "corner", "basically",
  "think", "pretty", "honestly", "literally", "great", "sauce", "chips", "snack"]);
function fuzzyFood(lemma) {
  // Only try words of 5+ letters that are not common English words
  if (lemma.length < 5 || NOT_FOOD.has(lemma) || QUANTITY_WORDS.has(lemma) || UNIT_WORDS.has(lemma) || MODIFIER_WORDS.has(lemma)) return null;
  const maxDist = lemma.length >= 7 ? 2 : 1;
  let best = null, bestD = Infinity;
  for (const key of SINGLE_KEYS) {
    if (Math.abs(key.length - lemma.length) > maxDist) continue;
    if (key[0] !== lemma[0]) continue; // typos rarely change the first letter
    const d = editDistance(lemma, key);
    if (d < bestD) { bestD = d; best = key; }
  }
  return bestD <= maxDist ? best : null;
}

// ---------- 5. Named entity recognition ----------
// Returns { tokens, entities, ingredients }
// Entity labels: INGREDIENT, QUANTITY, UNIT, MODIFIER
function extractEntities(text) {
  const tokens = tokenize(text);
  const lemmas = tokens.map(t => lemmatize(t.text));
  const entities = [];
  let i = 0;
  while (i < tokens.length) {
    let matched = false;

    // (a) Multi-word modifier phrases, e.g. "about to go bad"
    for (const phrase of MODIFIER_PHRASES) {
      const words = phrase.split(" ");
      const slice = tokens.slice(i, i + words.length).map(t => t.text.toLowerCase());
      if (slice.join(" ") === phrase) {
        entities.push(makeEntity(text, tokens, i, i + words.length, "MODIFIER", phrase));
        i += words.length; matched = true; break;
      }
    }
    if (matched) continue;

    // (b) Longest exact match in the food gazetteer ("soy sauce" before "soy")
    for (let len = Math.min(MAX_PHRASE_LEN, tokens.length - i); len >= 1; len--) {
      const key = lemmas.slice(i, i + len).join(" ");
      if (GAZETTEER.has(key)) {
        entities.push(makeEntity(text, tokens, i, i + len, "INGREDIENT", GAZETTEER.get(key)));
        i += len; matched = true; break;
      }
    }
    if (matched) continue;

    const lemma = lemmas[i];
    const raw = tokens[i].text.toLowerCase();

    // (c) Rule-based tags
    if (/^\d/.test(raw) || QUANTITY_WORDS.has(raw)) {
      // "a"/"an" only count as a quantity when followed by a unit or a food word
      if ((raw === "a" || raw === "an") && !nextIsFoodOrUnit(lemmas, i)) { i++; continue; }
      entities.push(makeEntity(text, tokens, i, i + 1, "QUANTITY", raw));
    } else if (UNIT_WORDS.has(lemma)) {
      entities.push(makeEntity(text, tokens, i, i + 1, "UNIT", lemma));
    } else if (MODIFIER_WORDS.has(raw) || MODIFIER_WORDS.has(lemma)) {
      entities.push(makeEntity(text, tokens, i, i + 1, "MODIFIER", raw));
    } else {
      // (d) Fuzzy match for typos
      const guess = fuzzyFood(lemma);
      if (guess) {
        const e = makeEntity(text, tokens, i, i + 1, "INGREDIENT", GAZETTEER.get(guess));
        e.fuzzy = true;
        entities.push(e);
      }
    }
    i++;
  }
  const ingredients = [...new Set(entities.filter(e => e.label === "INGREDIENT").map(e => e.norm))];
  return { tokens, entities, ingredients };
}
function nextIsFoodOrUnit(lemmas, i) {
  const n = lemmas[i + 1];
  if (!n) return false;
  return UNIT_WORDS.has(n) || GAZETTEER.has(n) || MODIFIER_WORDS.has(n) || n === "few" || n === "couple" || n === "bit" || n === "little" || n === "lot" || n === "handful" || n === "dozen";
}
function makeEntity(text, tokens, from, to, label, norm) {
  const start = tokens[from].start, end = tokens[to - 1].end;
  return { text: text.slice(start, end), start, end, label, norm };
}

// ---------- 6. Recipe matching ----------
// Score = (ingredients you have) / (ingredients the recipe needs), ignoring staples.
function matchRecipes(ingredients, recipes) {
  const have = new Set(ingredients);
  return recipes.map(r => {
    const needed = r.ingredients.filter(x => !STAPLES.has(x));
    const youHave = needed.filter(x => have.has(x));
    const missing = needed.filter(x => !have.has(x));
    const optionalHave = (r.optional || []).filter(x => have.has(x));
    const score = needed.length ? youHave.length / needed.length : 0;
    return { ...r, youHave, missing, optionalHave, score };
  })
    .filter(r => r.youHave.length > 0)
    .sort((a, b) => b.score - a.score || a.missing.length - b.missing.length || b.optionalHave.length - a.optionalHave.length);
}

window.FridgeNLP = { tokenize, lemmatize, editDistance, extractEntities, matchRecipes };
