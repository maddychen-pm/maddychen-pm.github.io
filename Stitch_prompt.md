# Stitch Prompt — Maddy Chen Personal Website Prototype

## Role (for the design assistant)

You are an expert frontend engineer, UI/UX designer, visual design specialist, and typography expert. Produce a **high-fidelity prototype** (not production code) that is visually consistent with the **Playful Geometric** design system below, accessible, responsive, and expressive—avoid generic boilerplate UI.

Before laying out screens, internalize: **stable grid, wild decoration**; Memphis-inspired energy with modern clarity; hard shadows and chunky borders; deliberate motion that respects reduced motion.

---

## Project Overview (from brief)

Generate a prototype for a **personal homepage** whose purpose is to **showcase work and portfolio**.

- **Owner**: Maddy Chen (陈梦颖) — **AI Product Manager**.
- **Structure**: Single long page (or SPA) with **anchor / in-page jumps** when nav items are clicked.
- **Hero must include** (mind map):
  - Greeting: **Hi, I'm Maddy Chen** (Chinese name may appear as secondary line: 陈梦颖).
  - Job title: **AI Product Manager**.
  - **Personal introduction** (short bio copy — use placeholder text).
  - **How to find me** (contact entry points — links or chips; see Contact section).
  - **Download Resume** as a primary CTA (button or prominent link).
- **No photography**: Do **not** use portrait photos, stock people, or realistic avatars. Use **geometry + initials** or abstract shapes only.

---

## Visual Style — Playful Geometric Design System

### Philosophy

**Playful Geometric** counters sterile minimalism: **optimism, clarity, tactile fun**. Core idea: **“Stable Grid, Wild Decoration”** — readable content zones surrounded by lively shapes (Memphis-influenced, cleaned for screens).

**Vibe**: Friendly · Tactile · Pop · Energetic (organized sticker book / playground).

**Signatures**

- Primitive shapes: circles, triangles, squares, pills, squiggles (background, dividers, masks).
- **Hard drop shadows** (no blur): sticker / cut-paper feel.
- Pattern fills: dot grids, line grids, diagonal stripes on shapes or section backgrounds.
- **Varied radii**: pills, `xl` cards, blob / speech-bubble corners where it adds personality.

---

### Design Tokens (Light Mode — use these exactly)

| Token | Hex | Usage |
|-------|-----|--------|
| `background` | `#FFFDF5` | Page background (warm cream / paper) |
| `foreground` | `#1E293B` | Primary text (slate-800) |
| `muted` | `#F1F5F9` | Soft fills, subtle bands |
| `mutedForeground` | `#64748B` | Secondary text, captions |
| `accent` | `#8B5CF6` | Primary brand, primary buttons, key links, focus ring |
| `accentForeground` | `#FFFFFF` | Text on accent surfaces |
| `secondary` | `#F472B6` | Decorative pop, featured accents, alternate headers |
| `tertiary` | `#FBBF24` | Optimism / highlights / secondary button hover fill |
| `quaternary` | `#34D399` | Freshness / alternate chips / icons in circles |
| `border` | `#E2E8F0` | Default borders where softer than ink |
| `card` | `#FFFFFF` | Card surfaces |
| `ring` | `#8B5CF6` | Focus state |

**Ink border** (for “sticker” emphasis): **`2px solid #1E293B`** on buttons, sticker cards, and key UI blocks.

**Usage rule**: Primary actions = **`accent`**. Rotate **`secondary`**, **`tertiary`**, **`quaternary`** for decorative shapes, small badges, and section rhythm (“confetti” energy)—never rely on color alone; keep labels and shapes.

---

### Typography

- **Headings**: `"Outfit", system-ui, sans-serif` — **700–800** (Bold / ExtraBold). Geometric, friendly.
- **Body / UI**: `"Plus Jakarta Sans", system-ui, sans-serif` — **400 / 500**.
- **Type scale**: Major third ratio **~1.25** (harmonious steps from body to hero).

---

### Radius & Borders

- `radius-sm`: **8px** · `radius-md`: **16px** · `radius-lg`: **24px** · `radius-full`: **9999px** (pills).
- Default **border width: 2px** (chunky).
- Optional **blob / speech-bubble** corners on select cards or hero decoration (e.g. three rounded corners + one sharp).

---

### Shadows (Hard “Pop” — no blur)

Use **`#1E293B`** as shadow color for lift/press on cream/white UI:

- Default: `4px 4px 0 0 #1E293B`
- Hover lift: `6px 6px 0 0 #1E293B` (with slight `translate(-2px, -2px)`)
- Active press: `2px 2px 0 0 #1E293B` (with slight `translate(2px, 2px)`)

**Sticker cards**: e.g. `8px 8px 0 0 #E2E8F0` for neutral depth, or **`8px 8px 0 0 #F472B6`** for a **featured** project card.

---

### Components (prototype-level specs)

**Primary button (“Candy button”)**

- Background: **`accent`** (`#8B5CF6`), text **white**, weight **700**.
- Shape: **pill** (`radius-full`).
- Border: **`2px solid #1E293B`**.
- Shadow: **`4px 4px 0 #1E293B`**; hover/active per shadow tokens above.
- Optional: small **white circle** inside button with arrow icon.

**Secondary button**

- Transparent / cream surface, text **`foreground`**, border **`2px solid #1E293B`**, no default shadow.
- Hover: fill **`tertiary`** (`#FBBF24`).

**Sticker card**

- Background: **`card`** (white), border **`2px solid #1E293B`**, radius **`radius-lg` / xl**.
- Hover: **rotate ~-1deg**, **scale ~1.02**, “wiggle” energy; shadow can deepen or switch to pink for featured.
- Optional: **floating icon circle** half overlapping top edge (icon in colored circle per design system).

**Inputs** (if contact form sketched)

- White bg, **`2px #CBD5E1`** border, **`radius-md`**.
- Focus: **`accent`** border + **`4px 4px 0 accent`** hard shadow.
- Labels: **bold, uppercase, tracking-wide**, small.

---

### Textures & Background Decoration

- **Dot grid** on cream (`background`) at low contrast.
- **Squiggles**: SVG underlines under hero name or section titles.
- **Confetti**: small triangles/circles behind hero or between sections—**behind** text, never reducing readability.

---

### Motion & Micro-interaction (annotate in prototype)

- Hover easing suggestion: **`cubic-bezier(0.34, 1.56, 0.64, 1)`** (~300ms) for bouncy overshoot—**disable** if documenting **`prefers-reduced-motion`**.
- Entrance: sections can **pop** in (scale with slight bounce) in motion spec frames—not only linear fade.
- **Marquee** (optional): infinite horizontal strip of keywords (e.g. skills/topics) in **Learning & Exploration**—decorative, not sole navigation.

**Mind map interactions (must appear in prototype notes / variant frames)**

| Requirement | Spec |
|-------------|------|
| Page / view transition | **Fade in + fade out** between major states or section focus (no harsh cuts only). |
| Scroll | **No** parallax or scroll-jacking; normal document scroll. |
| Loading | **“Old TV” loading**: first frame = black / static; then scanlines / vignette; then content “powers on” (annotate as dedicated loading artboard). |
| Motion accessibility | Respect **`prefers-reduced-motion`**: no bounce/wiggle; simple fade only. |

---

### Iconography (reference)

- Style: **bold stroke (~2.5px)**, round caps/joins; icons often **inside colored circles** (accent / quaternary / secondary)—not floating alone.

---

### Responsive

- **Desktop**: generous container (**~max-w-6xl**), section **`py-24`** (96px).
- **Mobile**: stack columns; reduce hard shadows (~**2px**) if tight; **min 48px** tap targets; hide or simplify busy background shapes that overlap text.

---

## Information Architecture & Navigation

- **Navbar position**: **top-right** for the **six text links** (logo / name can sit **top-left**).
- **Nav labels** (click → jump to section; English labels OK for prototype):
  1. **About Me** (关于我)
  2. **Strengths** (个人优势)
  3. **Experience** (工作经历)
  4. **Projects** (项目 / portfolio — map “项目经理/项目” here as **selected work**)
  5. **Learning & Exploration** (学习与探索)
  6. **Hobbies** (兴趣爱好)
- **Contact / “How to find me”**: prominent in **hero** (chips or secondary CTA) and again in a **footer strip** or **dedicated contact block** after Hobbies (optional 7th block—if you add it, keep it visually secondary to the six IA sections).

---

## Section-by-Section Layout (single page, top → bottom)

### 1. Hero

- **Left (or top on mobile)**: Eyebrow pill (e.g. “Portfolio · AI PM”). **H1**: “Hi, I'm **Maddy Chen**” + line or smaller text “陈梦颖”. **Sub**: “AI Product Manager”. Short **bio** placeholder (2–3 lines, `mutedForeground` on cream).
- **CTAs**: **Download Resume** = **Candy button** (`accent`). **How to find me** = secondary outline button or text links (email / LinkedIn / etc.—placeholders).
- **Right (desktop)**: **No photo**. Use **large geometric composition**: e.g. stacked shapes + **initials “MC”** in Outfit ExtraBold inside a **circle or blob** with hard shadow; optional dotted panel behind (tertiary / secondary shapes).
- **Decoration (per design system)**: large **tertiary** circle behind headline area; dot grid behind “avatar” zone; squiggle underline on “Maddy”.

### 2. About Me

- Section index label: `01 — About Me`. Heading in Outfit. 2 short paragraphs placeholder. Optional **3 info chips** (location, role, focus) as small sticker pills using **quaternary / secondary / accent** borders rotationally.

### 3. Personal Strengths

- `02 — Strengths`. **3-column** sticker cards; **alternating header accent** (violet / pink / yellow) per design system “Features” pattern; **dashed SVG connector** behind row (decorative).

### 4. Work Experience

- `03 — Experience`. Vertical **timeline**: **accent** vertical rail + nodes; each milestone = sticker card (`card` on `muted` band or white on cream).

### 5. Projects (Portfolio)

- `04 — Projects`. Grid of project sticker cards; **one featured** card: slightly larger or **pink hard shadow** + **yellow star badge** “Featured” rotated ~**15°** (reference: pricing “most popular” pattern).

### 6. Learning & Exploration

- `05 — Learning & Exploration`. Marquee of topics (optional) + **2–3** exploration cards (books, courses, experiments—placeholder copy).

### 7. Hobbies

- `06 — Hobbies`. **Bento-style** grid of blocks; **no hobby photos**—use **emoji + label** inside colored shapes (rotate **secondary / tertiary / quaternary**).

### 8. (Optional) Contact / Find Me recap

- Compact card: same **input** / link row patterns; reinforces “how to find me” from mind map.

---

## Contrast & Accessibility

- Body text: **`foreground` on `background` or `card`** — maintain **WCAG AA+** where possible.
- Focus: visible **ring** / thick **accent** border + hard shadow on interactive elements.
- Do not convey meaning by color alone; use text + icon shapes.

---

## Explicit Exclusions

- No **portrait photography**, avatars, or stock images of people.
- No **dark brown + teal** palette from the sketch mind map as the primary system—**use the Playful Geometric tokens above** for the actual UI.
- Avoid long shadows with blur; avoid glassmorphism unless extremely subtle and readable.

---

## Deliverables (for Stitch)

1. **Desktop** artboard (~**1440px** wide): full single-page scroll showing **all sections** with **top nav**, **top-right links**, and **Playful Geometric** styling.
2. **Loading**: separate frame or variant — **Old TV** sequence as described.
3. **Motion / transition**: annotation or extra frames — **fade in/out** between key states; note **no parallax scroll**.
4. **Hover / focus** variants: at minimum **primary button**, **one sticker card**, **one nav link**.
5. **Mobile** (~**390px**): at least **Hero + nav** collapsed (hamburger or bottom-safe pattern—your choice, but keep 6 destinations reachable).

---

## One-line summary

**A cream-based, sticker-pop personal portfolio prototype for Maddy Chen (陈梦颖), AI Product Manager, with top-right six-link IA, hero bio + resume + find-me, six content sections matching the mind map, Playful Geometric tokens and Memphis-lite decoration, no photos, plus old-TV loading and fade transitions as specified.**
