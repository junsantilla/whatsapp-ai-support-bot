# Design System — Talent Bridging (simplified)

Reference: [talentbridging.com](https://talentbridging.com/) · extracted 2026-12-17

Professional confidence with human warmth. Deep navy + warm orange, clean type, lots of whitespace, soft off-white bands, and subtle decorative circles.

---

## 1. Colors

| Token | Hex | Role |
|---|---|---|
| `primary` | `#1C234B` | Deep navy — primary buttons, brand mark, active states, anchors |
| `accent` | `#E76B32` | Warm orange — secondary CTAs, hero sections, gradients, decorative circles |
| `link` | `#CC3366` | Inline links only (signals interactivity distinct from CTAs) |
| `canvas` | `#FFFFFF` | Default page background, text on dark/accent |
| `body` | `#F4F6FC` | Off-white alternate section background, badge backgrounds |
| `ink` | `#4A5565` | Headings and body text |
| `neutral-1` | `#333333` | Navigation, secondary text |
| `neutral-2` | `#D3D3D3` | Borders, hairlines, dividers |
| `neutral-3` | `#272727` | Footer / dense text |
| `neutral-4` | `#000000` | High-contrast overlays only |
| `accent-1` | `#C47437` | Decorative circles (muted terracotta) |
| `accent-4` | `#69727D` | Icon fills (gray-blue) |

**Gradient (accent band / decorative circles):**
`linear-gradient(255deg, #E86B32 0%, #FA3700 100%)`

> No semantic error/success/warning colors exist. Don't invent new hues; the palette is intentionally limited. `#1F2B57` (accent-2) and `#007AFF` (accent-3) are rarely used — avoid them in primary UI.

---

## 2. Typography

- **Headings / nav / labels:** Poppins (weights 600, 700, 900)
- **Body / buttons / inputs:** Montserrat (weights 400, 500)
- Fallback: `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- Never introduce a third font family.

| Style | Font | Size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|---|
| Display XL | Poppins | 83px | 700 | 1.0 | 0 | Hero headings (≥768px) |
| Display LG | Poppins | 56px | 700 | 1.2 | 0 | Hero headings (<768px) |
| Display MD | Poppins | 48px | 700 | 1.2 | 0 | Secondary page titles |
| Heading LG Strong | Poppins | 36px | 900 | 1.15 | 0 | Max emphasis headings |
| Heading LG | Poppins | 36px | 700 | 1.2 | 0 | Primary section headings |
| Heading MD | Poppins | 32px | 600 | 1.0 | 0 | Subsection headings |
| Heading SM | Poppins | 28px | 600 | 1.2 | 0 | Card / block titles |
| Heading XS | Poppins | 20px | 600 | 1.2 | 0 | Small headings, lists |
| Heading XS Caps | Poppins | 20px | 600 | 1.2 | 1px | Uppercase labels, badge text |
| Body XL | Montserrat | 20px | 500 | 1.5 | 0 | Callouts, emphasized copy |
| Body LG | Montserrat | 18px | 400 | 1.7 | 0 | Intro paragraphs |
| Body MD | Montserrat | 15px | 500 | 1.7 | 0 | Standard body copy |
| Body SM | Montserrat | 14px | 400 | 1.7 | 0 | Secondary text, fine print |
| Body SM Strong | Montserrat | 14px | 600 | 1.6 | 0 | Emphasis inside body |
| Body XS | Montserrat | 13px | 400 | 1.7 | 0 | Footnotes, metadata |
| Nav | Poppins | 15px | 600 | 1.0 | 0 | Top-level nav links |
| Button | Montserrat | 16px | 400 | 1.5 | 0 | Button labels |
| Label SM | Montserrat | 11px | 400 | 1.4 | 0.2px | Input text / form labels |
| Label XS | Poppins | 10px | 600 | 2.0 | 0 | Input labels, hints |
| Caption XS | Poppins | 12px | 700 | 1.5 | 1.8px | Tags, decorative captions |

**Rules**
- Headings are tight (line-height 1.0–1.2). Never exceed 1.2.
- Body is spacious (line-height 1.7). Keep it.
- Poppins is for headings, nav, and labels only — never long body copy.

---

## 3. Spacing & Layout

| Token | Value | Use |
|---|---|---|
| `xxs` | 4px | Micro gaps |
| `xs` | 8px | Label margin, tight gaps |
| `sm` | 12px | Internal padding, small gaps |
| `md` | 16px | Standard gaps, nav padding |
| `lg` | 20px | Section horizontal padding (all breakpoints) |
| `xl` | 24px | Card padding |
| `xxl` | 32px | Large section breaks |
| `xxxl` | 40px | Major content separation |
| `section` | 52px | Section vertical padding |
| `band` | 60px | Full-width band padding |

- **Container:** centered, max-width `1420px`, horizontal padding `20px`.
- **Rhythm:** alternate full-width bands of `canvas` (#FFF) and `body` (#F4F6FC) to separate sections. Prefer color-blocking over shadows.
- **Grid:** 3 columns on mobile/tablet, 7 columns at ≥1280px.

---

## 4. Radius, Borders, Elevation

| Token | Value | Use |
|---|---|---|
| `none` | 0px | Images, overlays, ghost buttons |
| `xs` | 10px | Inputs, small cards |
| `sm` | 20px | Cards, medium containers |
| `full` | 9999px | Primary/secondary buttons, badges, circles |

- **Borders:** `1px` default (inputs, cards, dividers); `2px` only for deliberate emphasis/focus.
- **Elevation:** single-tier only. Flat by default. One shadow for floating elements (dropdowns, modals):
  `0 4px 10px -2px rgba(0, 0, 0, 0.1)`
- **Opacity:** `0.20–0.30` for decorative circles, `0.5` for disabled/placeholder, `0.65` for mid overlays. Decorations never exceed 0.66.
- **Z-index:** dropdown `10`, modal `9999`, toast `999999999`.

---

## 5. Components

### Buttons
All pill-shaped (`border-radius: 9999px`), no border, no shadow. Font: Montserrat 16px (weight 500).

| Variant | Background | Text | Padding | Height |
|---|---|---|---|---|
| Primary | `#1C234B` | `#FFFFFF` | `15px 45px` | 45px |
| Secondary | `#E76B32` | `#FFFFFF` | `15px 50px` | 45px |
| Ghost | transparent | `#1C234B` | `12px 12px` | auto (Poppins 15px / 600) |
| Small | `#1C234B` | `#FFFFFF` | `8px 20px` | 30px (Poppins 14px / 600) |

- **Hover:** slight darken / opacity to 1; no transform.
- **Focus visible:** `box-shadow: 0 0 0 2px #fff, 0 0 0 4px #000` (double ring).
- **Disabled:** `opacity: 0.5`.

### Cards
- Background `#FFFFFF`, border `1px solid #D3D3D3`, radius `20px`, padding `24px`, no shadow.
- Alternate sections: background `#F4F6FC`, padding `60px 20px`, text `#4A5565`.

### Forms
- Input: white bg, `1px solid #D3D3D3`, radius `10px`, padding `12px 16px`, Montserrat 11px, color `#4A5565`.
- Placeholder: 50% opacity. Focus: border color `currentColor`.
- Label: Poppins 10px / 600, color `#4A5565`, `margin-bottom: 8px`.
- Never rely on focus ring alone for inputs — pair with a border color change.

### Navigation
- Top bar: white bg, `1px solid #D3D3D3` bottom border, padding `12px 16px`.
- Links: Poppins 15px / 600, color `#333333`, padding `8px 16px`; active = white text on `#1C234B`.
- Links appear at ≥1280px (7 items). Below that: hamburger toggle, circular (`#1C234B` bg, white icon, padding 12px).

### Badges & Decorative Circles
- Icon badge: 38×38px circle, bg `#F4F6FC`, icon color `#69727D`, border-radius `9999px`.
- Decorative circles: absolutely positioned behind content, `border-radius: 9999px`, color `#C47437` or the orange gradient, opacity `0.20–0.30`. Never affect layout.

### Links
- Color `#CC3366`; hover darkens to `#333333` (stays distinct from background); focus uses double ring.

---

## 6. Responsive Behavior

| Breakpoint | Content width | Grid | Nav | Hero heading | Section padding X |
|---|---|---|---|---|---|
| 375px | 355px | 3 col | Hamburger | 56px | 20px |
| 768px | 748px | 3 col | Hamburger | 83px | 20px |
| 1024px | 1004px | 3 col | Hamburger | 83px | 20px |
| 1280px | 1260px | 7 col | 7 links visible | 83px | 20px |
| 1440px | 1420px | 7 col | 7 links visible | 83px | 20px |

- Single heading jump: 56px at 375px → 83px from 768px up.
- Collapse nav to hamburger below 1280px; expand at 1280px+.
- Touch targets: minimum 45px height, 16px spacing between targets. Icon badges are 38px — add padding on mobile.

---

## 7. Do / Don't

**Do**
- Use pill buttons for all CTAs; use navy for primary, orange for secondary.
- Separate sections with white ↔ off-white (`#F4F6FC`) bands instead of shadows.
- Keep body text at 1.7 line-height, headings at ≤1.2.
- Use Montserrat for body and buttons; Poppins for headings, nav, labels.
- Keep decorative circles subtle (opacity 0.20–0.30) and behind content.
- Reserve `#CC3366` for inline links only.

**Don't**
- Don't put sharp corners on buttons or cards.
- Don't stack or layer shadows.
- Don't use Poppins 700 for body copy.
- Don't invent new semantic colors (red/green/yellow).
- Don't exceed 60px vertical section padding.
- Don't add a third font family.
- Don't lean on `#007AFF` or `#69727D` for primary UI.

---

## 8. Known Gaps

- No dark mode tokens were defined (light theme only).
- No error / success / warning colors — add only after consulting the brand owner.
- Hover/focus/disabled states are partially captured; use the standard conventions above for the rest.
- No transition/animation timings were extracted.
- Public pages only; authenticated surfaces not analyzed.

---

## CSS Token Starter (Tailwind v4)

```css
@theme {
  --color-primary: #1C234B;
  --color-accent: #E76B32;
  --color-link: #CC3366;
  --color-canvas: #FFFFFF;
  --color-body: #F4F6FC;
  --color-ink: #4A5565;
  --color-neutral-1: #333333;
  --color-neutral-2: #D3D3D3;

  --font-display: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-sans: "Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

  --radius-xs: 10px;
  --radius-sm: 20px;
  --radius-full: 9999px;

  --shadow-float: 0 4px 10px -2px rgba(0, 0, 0, 0.1);
}
```
