# Part 3: Landing Page Requirements & Specifications

**Product Requirement:** FridgeChef (B2C consumer web app) - Homepage
**Purpose:** Turn a tired, problem-aware visitor ("I have nothing to eat") into someone who tries FridgeChef right now, by showing that it understands plain-English fridge descriptions and instantly suggests meals from what they already have.
**Template:** B2C SaaS Landing Page (Template 2)
**Stack:** React-style single page (Tailwind CSS + DaisyUI), with the live app on its own page (`/app`)
**Branding:** Use the FridgeChef Brand Identity & Design System (produce gradient, Inter + DM Serif Display, light "countertop" and dark "midnight snack" themes)

---

## UI Components

### 1. Navigation Bar (sticky)

- **Left:** FridgeChef logo (fridge icon with a small chef's hat) + wordmark in DM Serif Display
- **Center links:** How it works · Features · Reviews · FAQ
- **Right:** Dark/light toggle (sun/moon icon) + primary button **"Try it free"** (links to `/app`)
- **Behavior:** Transparent over the hero, turns solid white (or dark) with a soft shadow after 40px of scroll
- **Mobile:** Logo + hamburger; menu slides in from the right; "Try it free" stays visible

### 2. Urgency / Offer Banner (thin bar above the nav)

- **Copy:** "🍳 Free for students. No sign-up, no credit card. Just type and cook."
- **Style:** Lemon `#FFD966` background, Dark Blue text, 14px, dismissible (×)

### 3. Hero Section

- **Eyebrow (caption):** FOR EVERYONE WHO'S EVER SAID "THERE'S NOTHING TO EAT"
- **Headline (Display, DM Serif Display, gradient text):** "Your fridge already has dinner in it."
- **Subheadline (H5, Inter):** "Type what's in your fridge like you'd text a friend. FridgeChef reads it, finds your ingredients, and shows you meals you can make tonight."
- **Primary CTA:** **"Find my dinner now →"** (links to `/app`)
- **Micro-copy under CTA:** "Free · No account · Works on your phone"
- **Visual (right side on desktop, below on mobile):** A phone mockup showing the FridgeChef input with the text "half an onion, eggs, leftover rice" typing itself (MagicUI Typing Animation), followed by colored ingredient tags popping in and a "Veggie Fried Rice · 90% match" card
- **Background:** Light Gray `#F7F5F0` with soft blurred blobs of tomato and basil

### 4. Problem Section

- **Headline (H2):** "Open fridge. Stare. Close fridge. Order takeout."
- **Body:** "You bought spinach to eat healthier. It's turning to soup in the crisper. You've got half an onion, three eggs and Saturday's rice, but every recipe online wants 14 things you don't have. So you order delivery again, and on Sunday you throw the food away. Sound familiar?"
- **Three pain cards (icon + title + one line):**
  - 💸 **$200+ a month on delivery** — "The fees add up faster than your paycheck."
  - 🗑️ **Food in the trash** — "The average household wastes about a third of the food it buys."
  - 😩 **8 p.m. decision fatigue** — "Too tired to think, so you don't."

### 5. Solution / How It Works

- **Headline (H2):** "FridgeChef speaks fridge."
- **Subhead:** "No checklists. No scrolling through 400 ingredients. Just type."
- **3 steps (numbered cards in a row, stacked on mobile):**
  1. **Type it messy.** "'some leftover chicken, half a bell pepper, tortillas' — however you'd say it."
  2. **We pick out the food.** "Our language engine highlights every ingredient, amount and note (like 'leftover' or 'about to go bad')."
  3. **Cook tonight.** "See recipes ranked by how much you already have, plus what's missing."
- **Visual:** Animated example of the entity highlighter: the sentence with "half" (QUANTITY), "onion" (INGREDIENT), "leftover" (MODIFIER) in colored tags

### 6. Value Proposition / Benefits Snapshot (icon grid, 4 items)

- ✅ **Cook with what you've got** — "Recipes ranked by your ingredients, not a grocery list."
- ✅ **Waste less** — "Use up the leftovers before they go fuzzy."
- ✅ **Save money** — "Every meal at home is a takeout order you didn't pay for."
- ✅ **Zero setup** — "No account, no download. Open it and type."

### 7. Product Showcase (Live Demo)

- **Headline (H2):** "Try it right here."
- **Component:** Embedded mini version of the Fridge Input Box with a pre-filled example and a **"Show me recipes"** button that sends the text to `/app?q=...`
- **Text summary for non-interactors:** "Type your ingredients, FridgeChef highlights what it found, and shows your top matches with a match percentage."

### 8. Mid-Page CTA

- **Full-width gradient band** (brand produce gradient with a dark overlay for contrast)
- **Headline (H3, white):** "Tonight's dinner is 10 seconds away."
- **Button:** **"Find my dinner now →"**

### 9. Social Proof (Testimonials)

- **Headline (H2):** "Real people, real leftovers."
- **Rating line:** "★★★★★ loved by students who are tired of takeout" (placeholder until real reviews exist)
- **3 testimonial cards (first name, school/job, quote), marquee on desktop, swipe on mobile:**
  - **Maya, nursing student:** "I typed 'half an onion, eggs, leftover rice' and it gave me fried rice. My DoorDash bill went from $218 to $41."
  - **Jordan, roommate of 3:** "We use it every Sunday to clean out the fridge. Way less guilt."
  - **Priya, works nights:** "It actually gets how I type. I don't have to pick from a giant list."
- **Note:** Testimonials are sample copy for the class project and should be labeled as examples.

### 10. FAQ (accordion)

- **Is it really free?** "Yes. FridgeChef is free to use with no account and no credit card."
- **Do I need to type ingredients a certain way?** "Nope. Type like you text: 'some cheese, 2 tomatoes, leftover pasta.' FridgeChef figures it out."
- **What if I'm missing an ingredient?** "Each recipe shows what you have and what you're missing, so you can swap or skip."
- **Is my data private?** "Your text is processed right in your browser. Nothing is sent to a server."
- **Does it work on my phone?** "Yes. It's built mobile-first, so it works great standing at the fridge."

### 11. Final CTA

- **Headline (H2):** "Stop staring. Start cooking."
- **Subhead:** "Your fridge is already full of dinner. Let's find it."
- **Button:** **"Open FridgeChef →"**

### 12. Footer

- Logo + tagline "Cook what you've got."
- Links: How it works · App · FAQ
- "Built for CAI2300C Intro to NLP" credit line
- Social icons (TikTok, Instagram) as placeholders
- © 2026 FridgeChef

---

## The App Page (`/app`) — NLP Feature Spec

- **Purpose:** The working product. The NLP feature the landing page promises.
- **Input:** Large textarea, placeholder "e.g. half an onion, 3 eggs, leftover rice, some spinach that's about to go bad". Example chips the user can click to fill it.
- **NLP pipeline (runs in the browser, no API key):**
  1. Tokenize the text and normalize it (lowercase, strip punctuation)
  2. Lemmatize plurals ("eggs" → "egg", "tomatoes" → "tomato")
  3. Named entity recognition with a food gazetteer (dictionary of ingredients, including multi-word ones like "bell pepper" and "soy sauce") plus typo-tolerant fuzzy matching (edit distance)
  4. Tag QUANTITY ("3", "half", "some"), UNIT ("cup", "can"), and MODIFIER ("leftover", "frozen", "about to go bad")
  5. Recipe matching: score each recipe by ingredient coverage, ignoring pantry staples (salt, oil, water)
- **Output:**
  - The user's sentence with entity highlights (displaCy-style colored tags)
  - A table of extracted entities (text, label, normalized ingredient)
  - Recipe cards ranked by match %, with "You have" / "You're missing" lists and steps
- **Empty state:** "Tell me what's in your fridge and I'll find you something to cook."
- **Visual Style:** Same brand, light theme with dark mode toggle
