# Workspace UI/UX Design System & Anti-AI Rules

This workspace adheres strictly to the **Anti-AI / Anti-Slop Frontend Design System** (derived from `design-taste-frontend` / Taste Skill). All generated websites, landing pages, and web components must meet production-grade standards (benchmark: `figma.com` and `x.ai`).

---

## 1. The Nine House Rules

These rules take absolute precedence over generic UI defaults:

1. **No Captions Under Visuals:** Never put a caption, label, or description under any hero image, render, or visual. License and photo credits go into a single discreet footer line.
2. **Every Visual Renders:** Never show an empty placeholder ground or broken layout. Test and verify layout integrity across 1440px, 1024px, 768px, and 390px viewports.
3. **One Section Per Screen:**
   - The hero section stands completely alone on the first screen.
   - Every section is exactly one or two screens tall at 1440×900px.
   - Never allow a subsequent section heading to peek or bleed awkwardly into the current screen fold.
4. **Equal Left and Right Edges:** Content margins, alignments, and container wraps must maintain precise symmetry.
5. **Restrained Hover Micro-Animations:**
   - Linked cards lift subtly by `2px`.
   - Photographs zoom slightly (`1.02` to `1.03x`) inside a masked container.
   - Buttons visibly step on hover and depress on click.
   - Text underlines draw smoothly.
   - Card loops cycle quietly every 2.5–4s and pause/restart on user hover.
   - Every hero enters once on load (`data-enter`).
   - Every page features 1–2 intentional moments (dealt micro-experiences).
   - **Never** use 3D tilt, auto-advancing carousels, or timed tabs.
6. **Real Photography & Assets:** Use authentic, high-quality photographs matching the actual domain. If the client has no imagery, use licensed realistic stand-ins with proper footer attribution—never generic stock models or AI-hallucinated imagery.
7. **Real Full-Color Brand Icons:** Use real, authentic SVG logos and brand icons in their true colors. Never use hand-drawn knockoffs, AI-invented logos, or generic icon-in-a-colored-circle tropes.
8. **Context-Appropriate Aesthetic:**
   - Shader effects, WebGL, and complex scroll scenes are strictly reserved for technical subjects (tech, AI, dev tools, gaming, fintech, hardware).
   - Local businesses, cafes, bakeries, hotels, shops, and studios get crisp typography and real photography—never futuristic tech shaders.
9. **Realistic Address & Contact Formatting:**
   - Real-world addresses use street and district only (no fake house numbers, postcodes, or coordinates).
   - No fake phone numbers; example contact links use standard `.example` domains.

---

## 2. Anti-AI Copy & Anti-Slop Guardrails

Avoid the predictable patterns of model-generated website copy:

- **Banned Buzzwords (Slop Words):**
  Do not use: *delve, tapestry, realm, embark, beacon, multifaceted, paradigm, myriad, plethora, meticulous, intricate, interplay, elevate, unlock, unleash, empower, harness, supercharge, turbocharge, seamless, effortless, cutting-edge, revolutionary, transformative, holistic, next-level, next-generation, world-class, best-in-class, game-changer, state-of-the-art, bespoke, synergy, leverage, reimagine, robust, unparalleled, unrivalled.*
- **Banned Stock Phrases:**
  Do not use:
  - *"In today's fast-paced world..."*
  - *"Unlock the power of..."*
  - *"The future of X is here..."*
  - *"Say goodbye to..."*
  - *"Whether you're an A or a B..."*
  - *"Join thousands of happy users..."*
  - *"Trusted by teams worldwide..."*
  - *"Look no further..."*
  - *"X made simple / at your fingertips"*
- **Punctuation & Formatting Tells:**
  - Avoid excessive em dashes (`—`) cluttering sentences.
  - No exclamation marks in body or marketing copy.
  - No emoji as list bullet points.
  - No artificial question-and-answer headlines (*"The result? 10x faster."*).
  - Headings must name concrete things, categories, or actions; buttons must use an active verb and an explicit object (e.g., *"Download CLI"*, *"Book a Table"*).
- **No Fabricated Social Proof:**
  - Never generate fake testimonials, fake review quotes, or invented customer metrics.

---

## 3. Strict Aesthetic Prohibitions ("Never" List)

1. **No Violet/Purple AI Gradient Aesthetic:** Do not default to the stereotypical dark purple, neon violet, or blue-to-pink gradient backgrounds commonly produced by AI tools. Choose palette tokens grounded in the specific industry or brand identity.
2. **No Scroll Fade-In Clutter:** Never make cards, tiles, or rows fade in sequentially as the user scrolls. Do not put scroll-jacking, text parallax, or entrance animations on every single section.
3. **No Meaningless "Stat Strips":** Avoid placing arbitrary 3-item or 4-item counter strips (*"99.9% Uptime | 10M+ Users | 24/7 Support"*) unless directly provided as verified real facts in the brief.
4. **Single Unified Design System:**
   - One primary/secondary button style pairing.
   - One consistent card container treatment.
   - One unified border-radius scale (e.g. sharp for developer tools/fintech; soft/round for consumer apps).
   - Maximum container nesting depth of 2 boxes.
   - Clean typographic hierarchy without random font size jumping.
