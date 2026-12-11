# FridgeChef Brand Identity & Design System

## Brand Identity

### Brand Essence

- **Resourceful:** Makes something good out of what you already have
- **Friendly:** Talks like a friend in the kitchen, never like a cooking snob
- **Instant:** Answers in seconds, no account, no checklist
- **Warm:** Home cooking, family, the smell of onions in a pan
- **Thrifty:** Saves money and food, respects every leftover
- **Encouraging:** Builds confidence; every meal is a small win

### Brand Voice

- **Tone:** Warm, upbeat, and reassuring, like a roommate who's a good cook. Light humor, never judgmental about takeout or a messy fridge.
- **Language:** Plain, conversational English. Short sentences. Uses the customer's own words ("leftover rice," "about to go bad," "struggle meal"). No chef jargon.
- **Communication Style:** Show, don't lecture. Lead with the result ("You can make Veggie Fried Rice"), then the details. Celebrate small wins and frame missing ingredients as easy swaps, not failures.

### Brand Narrative

Every week, millions of students and young adults open a fridge full of "stuff," decide there's nothing to eat, order takeout, and throw out food on Sunday. FridgeChef was built for that moment. You type what's in your fridge the way you'd text a friend, "half an onion, eggs, leftover rice," and FridgeChef reads it, picks out your ingredients, and shows you real meals you can cook tonight with what you already have. No sign-up, no 400-item checklist, no blog posts about Tuscany. Just dinner, less waste, and a little more money left at the end of the month. FridgeChef turns "I have nothing to eat" into "look what I made."

## Design System

### Color Palette

#### Primary Colors

- **Gradient Base:** The FridgeChef identity is a "fresh produce" gradient that moves from ripe tomato through citrus to fresh herbs. (The Research Summary did not include a gradient, so the Syndicate defined this one as the brand's source of truth.)

  ```css
  background: linear-gradient(135deg, #FF6B4A 0%, #FF8C42 20%, #FFB347 40%, #FFD966 55%, #8FCB6B 75%, #3FA568 90%, #2E8B57 100%);
  ```

- **Primary Colors (Extracted from gradient):**
  - `#FF6B4A` **Tomato**: Appetite
  - `#FF8C42` **Carrot**: Energy
  - `#FFB347` **Saffron**: Warmth
  - `#FFD966` **Lemon**: Optimism
  - `#8FCB6B` **Lime**: Freshness
  - `#3FA568` **Basil**: Growth
  - `#2E8B57` **Herb Green**: Trust

#### Secondary Colors

- **Dark Blue (primary text):** `#1F2A44`
- **Medium Gray (secondary text):** `#6B7280`
- **Light Gray (backgrounds):** `#F7F5F0` (warm "countertop" off-white)
- **White:** `#FFFFFF`
- **Black:** `#111111`

#### Functional Colors

- **Success:** `#2E8B57`
- **Warning:** `#F2A900`
- **Error:** `#D64545`
- **Info:** `#3B82F6`

### Typography

#### Font Family

- **Primary Font:** **Inter**. Clean, highly readable at small sizes on phones, which is where Maya uses FridgeChef while standing at the fridge. Its wide range of weights works for UI labels, ingredient tags and body copy.
- **Secondary Font:** **DM Serif Display**. A warm, slightly old-fashioned serif for big headlines. It feels like a handwritten family recipe card and gives the brand its cozy, home-kitchen personality next to Inter's modern UI.

#### Font Sizes

| Style | rem | px | line-height |
|---|---|---|---|
| Display | 4rem | 64px | 1.05 |
| H1 | 3rem | 48px | 1.1 |
| H2 | 2.25rem | 36px | 1.2 |
| H3 | 1.875rem | 30px | 1.25 |
| H4 | 1.5rem | 24px | 1.3 |
| H5 | 1.25rem | 20px | 1.4 |
| H6 | 1.125rem | 18px | 1.4 |
| Body Regular | 1rem | 16px | 1.6 |
| Body Small | 0.875rem | 14px | 1.5 |
| Body XSmall | 0.75rem | 12px | 1.5 |
| Caption | 0.75rem | 12px | 1.4 (uppercase, 0.05em tracking) |

#### Font Weights

- Light (300)
- Regular (400)
- Medium (500)
- Semibold (600)
- Bold (700)

### UI Components

#### 21st.dev Components

- **Navigation:** Sticky header with logo, section links and a "Try it free" button
- **Layout:** Hero sections, feature grids, split image/text sections
- **Forms:** Large textarea input, buttons, chips/tags
- **Feedback:** Toasts, loading skeletons, empty states
- **Data Display:** Cards, badges, progress bars (ingredient match %)
- **Disclosure:** Accordion FAQ, expandable recipe steps

#### MagicUI Components

1. **Animated Gradient Text** for the hero headline using the produce gradient
2. **Typing Animation** that types an example fridge description in the demo box
3. **Animated Shiny Button** for the primary CTA
4. **Marquee** of testimonial cards
5. **Number Ticker** for "$ saved" and "meals made" stats
6. **Blur Fade** scroll-in animations for sections

#### reactbits.dev Components

- **Text Animations:** Split-text headline reveal
- **Backgrounds:** Soft animated blob background in the hero
- **Navigation:** Mobile slide-out menu
- **Data Display:** Tilted hover cards for recipe results

#### Custom Components

1. **Fridge Input Box:** A big, friendly textarea where users type their fridge contents in plain English
2. **Entity Highlighter:** Shows the user's sentence with each detected ingredient, quantity and modifier highlighted in a colored tag (the visible NLP / named entity recognition output)
3. **Recipe Match Card:** Recipe name, emoji/photo, match % bar, "You have" and "You're missing" lists, and steps
4. **Waste & Savings Meter:** A small visual of how many leftovers were used and estimated money saved vs. takeout

### Micro-Interactions

- **Button Hover:** Slight lift (translateY -2px) with a soft tomato shadow
- **Form Focus:** Textarea border glows with the Basil green and the placeholder fades out
- **Loading States:** A small bouncing pan/egg icon while ingredients are being extracted
- **Success Actions:** Ingredient tags "pop" in one by one (scale 0.8 to 1)
- **Navigation:** Smooth scrolling to sections, active link underline slides
- **Scrolling:** Sections fade and rise in as they enter the viewport

### Responsive Design

- **Mobile-First Approach:** Designed first for a phone held in one hand in front of the fridge.
- **Breakpoints:** sm 640px, md 768px, lg 1024px, xl 1280px, 2xl 1536px
- **Mobile Adaptations:** Hamburger menu, single-column stacked layout, full-width textarea and buttons, touch targets at least 44×44px, sticky bottom "Try it" button

### Accessibility

- **Color Contrast:** All text meets WCAG AA (4.5:1 for body text); gradient is decorative, never behind body text without an overlay
- **Keyboard Navigation:** Every control reachable and usable by keyboard, logical tab order
- **Screen Reader Support:** ARIA labels on inputs and buttons, live region announcing "5 ingredients found"
- **Visible Focus Indicators:** 3px Basil-green focus ring
- **Respect for Reduced Motion:** All animations disabled under `prefers-reduced-motion`

### Dark/Light Mode

Both modes are supported using DaisyUI themes (a light "countertop" theme and a dark "midnight snack" theme), with automatic detection of the system preference and a user-selectable toggle in the header.

## Implementation Guidelines

### CSS Framework

- Tailwind CSS
- DaisyUI
- Custom utilities (gradient text, entity tag colors)

### Animation Library

- **Framer Motion** for complex animations (tag pop-ins, card transitions)
- **Tailwind Animations** for simple ones (hover, pulse, fade)

### Icon System

- **Heroicons** as the main set, plus custom SVGs (fridge logo, pan, egg)

### Asset Management

- SVG for icons and logo
- WebP for images
- MP4/WebM for video

### Code Structure

- Component-Based Architecture
- Utility-First CSS
- Responsive Variants (mobile-first Tailwind prefixes)

## Design Tokens

```json
{
  "colors": {
    "primary": {
      "tomato": "#FF6B4A",
      "carrot": "#FF8C42",
      "saffron": "#FFB347",
      "lemon": "#FFD966",
      "lime": "#8FCB6B",
      "basil": "#3FA568",
      "herbGreen": "#2E8B57"
    },
    "neutral": {
      "darkBlue": "#1F2A44",
      "mediumGray": "#6B7280",
      "lightGray": "#F7F5F0",
      "white": "#FFFFFF",
      "black": "#111111"
    },
    "functional": {
      "success": "#2E8B57",
      "warning": "#F2A900",
      "error": "#D64545",
      "info": "#3B82F6"
    }
  },
  "typography": {
    "fontFamily": {
      "primary": "Inter, sans-serif",
      "secondary": "DM Serif Display, serif"
    }
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem",
    "lg": "1.5rem",
    "xl": "2rem",
    "2xl": "3rem",
    "3xl": "4rem"
  },
  "borderRadius": {
    "sm": "0.125rem",
    "md": "0.25rem",
    "lg": "0.5rem",
    "xl": "1rem",
    "full": "9999px"
  }
}
```
