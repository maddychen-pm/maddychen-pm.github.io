---
name: Stable Grid, Wild Decoration
colors:
  surface: '#fef7ff'
  surface-dim: '#ded7e4'
  surface-bright: '#fef7ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f1fe'
  surface-container: '#f3ebf8'
  surface-container-high: '#ede5f3'
  surface-container-highest: '#e7e0ed'
  on-surface: '#1d1a23'
  on-surface-variant: '#494454'
  inverse-surface: '#322f39'
  inverse-on-surface: '#f5eefb'
  outline: '#7b7486'
  outline-variant: '#cbc3d7'
  surface-tint: '#6d3bd7'
  primary: '#6b38d4'
  on-primary: '#ffffff'
  primary-container: '#8455ef'
  on-primary-container: '#fffbff'
  inverse-primary: '#d0bcff'
  secondary: '#a43073'
  on-secondary: '#ffffff'
  secondary-container: '#fc79bd'
  on-secondary-container: '#76014e'
  tertiary: '#765700'
  on-tertiary: '#ffffff'
  tertiary-container: '#956e00'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#ffd8e7'
  secondary-fixed-dim: '#ffafd3'
  on-secondary-fixed: '#3d0026'
  on-secondary-fixed-variant: '#85145a'
  tertiary-fixed: '#ffdf9f'
  tertiary-fixed-dim: '#f9bd22'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5c4300'
  background: '#fef7ff'
  on-background: '#1d1a23'
  surface-variant: '#e7e0ed'
typography:
  display:
    fontFamily: Outfit
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style
This design system centers on the tension between a disciplined, professional grid and the exuberant spirit of the Memphis design movement. It is tailored for a Portfolio context where AI-driven technical competence must coexist with creative energy and a distinct personality.

The style is **Neo-Brutalist Minimalism**: it uses high-contrast "ink" borders and hard-edge shadows to create a tactile, physical presence, while maintaining a clean, warm background that ensures content legibility. The emotional response is one of approachable expertise—stable enough to trust with complex AI product management, but wild enough to innovate. 

Visual interest is driven by "decoration as structural rhythm"—using dot grids and geometric confetti not as clutter, but as markers of section transitions and focal points.

## Colors
The palette is built on a "Warm Paper" foundation (`#FFFDF5`) to avoid the sterile feel of pure white. The primary interaction color is a vibrant Violet, supported by a secondary palette of Pink, Yellow, and Green to categorize different types of AI projects or product domains.

**Core Color Logic:**
- **Ink:** Use the Slate-800 (`#1E293B`) for all primary text, borders, and hard shadows to maintain a "printed" feel.
- **Accents:** Use the Tertiary Yellow and Secondary Pink for decorative background shapes and hover states.
- **Surface:** Main content cards remain pure white (`#FFFFFF`) to pop against the warm cream background.

## Typography
The typography strategy pairings a high-character geometric sans for impact with a soft, readable sans for long-form case studies.

- **Headlines (Outfit):** Set with tight letter-spacing and heavy weights. H1 and Display sizes should feel "heavy" on the page, acting as anchors for the surrounding decoration.
- **Body (Plus Jakarta Sans):** Chosen for its slightly rounded terminals which complement the geometric shapes of the brand. Use the Medium (500) weight for lead-in paragraphs to maintain visual weight against the thick borders.

## Layout & Spacing
The design system employs a **Stable Grid** layout. Everything is strictly aligned to an 8px baseline and a 12-column grid to ensure the "Wild Decoration" doesn't feel chaotic.

- **The Grid:** Use a 12-column fluid grid on desktop. Large decorative elements (like squiggles or oversized dots) should "break" the grid and sit in the margins to create depth.
- **Card Spacing:** Internal padding for cards should be generous (min 32px) to balance the heavy 2px borders.
- **Section Breaks:** Use "Decoration Zones"—areas of the layout where the grid is visible via a light dot-grid background, used to separate major case studies.

## Elevation & Depth
Depth is created through **Hard Displacement** rather than light simulation. 

- **Hard Shadows:** Use a consistent 4px x 4px offset with 0px blur using the `#1E293B` Ink color. This applies to buttons, cards, and input fields.
- **Layering:** Background decoration (squiggles, dots) should sit at Z-index -1. Interactive elements should "lift" on hover by increasing the shadow offset to 6px x 6px and shifting the element -2px on both axes.
- **Tonal Depth:** Use the Muted background (`#F1F5F9`) for secondary "well" areas or code snippets within case studies.

## Shapes
The shape language is a mix of strict geometry and organic "play" accents.

- **Base Radius:** 16px (md) is the standard for cards and main containers.
- **Interactive Radius:** Buttons and chips use a pill-shape (Full) to contrast against the rectangular layout of the grid.
- **Decorative Shapes:** Utilize "squiggles" (hand-drawn vector feel) and "confetti" (small circles, triangles, and L-shapes) in accent colors to punctuate headers and empty states.
- **Borders:** All primary UI components must feature a 2px ink border.

## Components
- **Buttons:** Primary buttons use the Accent Violet background, 2px Ink border, and 4px Hard Shadow. Text is white or high-contrast. Hover state shifts the button up/left.
- **Cards:** White background, 2px Ink border, 16px corner radius. Hard shadows are required. Header area of cards can have a 2px bottom border or a solid color fill (Pink/Yellow/Green) to denote project category.
- **Chips/Tags:** Pill-shaped with a 1px or 2px border. Use the secondary colors (Yellow/Green) as subtle background fills (20% opacity).
- **Input Fields:** 2px border, 8px radius. On focus, the border color remains Ink, but the Hard Shadow changes to the Accent Violet color.
- **Lists:** Use custom bullet points—geometric shapes like small squares or triangles in varying accent colors instead of standard dots.
- **Process Steppers:** Use heavy 2px lines connecting large circular numbers to emphasize the "AI Workflow" logic.