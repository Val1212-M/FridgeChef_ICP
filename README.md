# FridgeChef 🧑‍🍳

**CAI2300C Intro to NLP · Module 4 · Valerie Martinez**

Type what's in your fridge in plain English ("half an onion, eggs, leftover rice") and FridgeChef pulls out the ingredients with NLP and suggests recipes you can make tonight.

- `index.html`: landing page (built from the combined business plan in `docs/`)
- `app.html`: the NLP app
- `js/nlp.js`: ingredient extraction (tokenizer, lemmatizer, gazetteer NER, Levenshtein typo correction, QUANTITY/UNIT/MODIFIER rules, recipe scoring)
- `js/recipes.js`: recipe data
- `docs/`: outputs of the VibeBusinessPlanning prompts (research, diary, brand, landing page spec) and the combined markdown file

## The NLP feature

Named entity recognition for food, done in the browser with plain JavaScript. No API key and no server; the text never leaves your device.

1. Tokenize the text and keep character positions for highlighting
2. Lowercase and lemmatize ("eggs" → "egg")
3. Match against a food dictionary, longest match first ("soy sauce", "black beans"), mapping synonyms to one ingredient ("cheddar" → cheese)
4. Fix typos with edit distance ("brocoli" → broccoli)
5. Tag QUANTITY, UNIT and MODIFIER words ("half", "can", "leftover", "about to go bad")
6. Rank recipes by ingredients you have ÷ ingredients needed

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder. Deployed on Netlify as a static site (no build step).
