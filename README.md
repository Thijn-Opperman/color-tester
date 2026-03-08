# BFLY Agency — Color Palette Iterations

A Next.js project showcasing **BFLY** (Butterfly) Agency website designs with multiple color palette iterations. Built for evaluating and comparing different color schemes in a real agency context.

## Project Overview

This project demonstrates how different color palettes and hierarchies can transform the same agency website layout. Each iteration explores alternative color combinations, primary/secondary relationships, and overall visual identity.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

---

## Available Versions

| Route | Description |
|-------|-------------|
| `/` | **Iteration 1** — Orange primary, green secondary |
| `/iteratie-2` | **Iteration 2** — Green prominent (Black Forest) |
| `/iteratie-3` | **Iteration 3** — New light green (#6DBA6A) |
| `/iteratie-4` | **Iteration 4** — Dark green primary, orange & light green secondary |
| `/zwart` | **Dark version** — Black background variant |
| `/definitief` | **Definitive iteration** — Final palette with #0F0F0F, #ECECEC, #1A5B47, #4B913E, #DDEEAA, #F98106 |

Use the navigation links on any page to switch between versions.

---

## Iteration Details

### Iteration 1 (Homepage `/`)

**Color hierarchy:** Orange primary, green secondary

- **Primary:** Princeton Orange (#F98106), Pumpkin Spice (#FA6A07), Flame Orange (#FB5207)
- **Secondary:** Black Forest (#1C3A13)
- **Neutrals:** Black (#070707), White (#FEFEFF)

**Design notes:**
- Light hero with orange gradient blobs
- Orange gradient services section
- Green used for secondary buttons, testimonial accents, footer links

---

### Iteration 2 (`/iteratie-2`)

**Color hierarchy:** Green prominent

- **Primary:** Black Forest (#1C3A13)
- **Secondary:** Orange shades for accents
- **Neutrals:** Black (#070707), White (#FEFEFF)

**Design notes:**
- Light hero with green-accented badge
- Dark services section, Black Forest About section
- Green featured in gradients, borders, and section backgrounds

---

### Iteration 3 (`/iteratie-3`)

**Color hierarchy:** Light green variation

- **Primary:** Light green (#6DBA6A) replaces Black Forest
- **Secondary:** Orange gradient for CTAs
- **Neutrals:** Black (#070707), White (#FEFEFF)

**Design notes:**
- Same structure as Iteration 2 with updated green
- Light green About section with dark text for contrast
- Fresher, more mint/sage palette

---

### Iteration 4 (`/iteratie-4`)

**Color hierarchy:** Dark green primary, orange & light green secondary

- **Primary:** #063002, #187712 (dark greens)
- **Secondary:** #F98106 (orange), #6DBA6A (light green)
- **Palette:** #0F0F0F, #EAF2E3, #DAE2CB

**Design notes:**
- Dark green navigation and sections
- Cream (#EAF2E3) hero and footer
- Orange for CTAs, light green for accents

---

### Definitive Iteration (`/definitief`)

**Color hierarchy:** Balanced green & orange palette

- **Backgrounds:** #0F0F0F (dark), #ECECEC (light gray)
- **Primary green:** #1A5B47 (dark green), #4B913E (medium green)
- **Accent:** #DDEEAA (light mint)
- **Primary CTA:** #F98106 (orange)

**Design notes:**
- Clean hero with #ECECEC base and #DDEEAA mint accent
- #1A5B47 services section
- #0F0F0F about section
- #F98106 CTA section
- Full dark mode support with palette variants

---

### Dark Version (`/zwart`)

**Theme:** Full dark mode

- Black (#070707) hero and dark sections
- Black Forest (#1C3A13) services section
- Same content as Iteration 2, inverted backgrounds

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript

---

## Project Structure

```
app/
├── page.tsx              # Iteration 1
├── layout.tsx
├── globals.css
├── iteratie-2/
│   └── page.tsx          # Iteration 2
├── iteratie-3/
│   └── page.tsx          # Iteration 3
├── iteratie-4/
│   └── page.tsx          # Iteration 4
├── definitief/
│   └── page.tsx          # Definitive iteration
└── zwart/
    └── page.tsx          # Dark version
```

---

## Color Reference

| Name | Hex | Used In |
|------|-----|---------|
| Black | #070707 | Dark sections, text |
| White | #FEFEFF | Light backgrounds, light text |
| Princeton Orange | #F98106 | Accents, CTAs |
| Pumpkin Spice | #FA6A07 | Gradients |
| Flame Orange | #FB5207 | Gradients, accents |
| Black Forest | #1C3A13 | Iterations 1, 2, Dark |
| Light Green | #6DBA6A | Iterations 3, 4 |
| Dark Green | #063002 | Iteration 4 |
| Forest Green | #187712 | Iteration 4 |
| Cream | #EAF2E3 | Iteration 4 |
| Sage | #DAE2CB | Iteration 4 |
| Dark gray | #0F0F0F | Definitive |
| Light gray | #ECECEC | Definitive |
| Forest teal | #1A5B47 | Definitive |
| Meadow green | #4B913E | Definitive |
| Light mint | #DDEEAA | Definitive |

---

## License

All rights reserved — BFLY Butterfly Agency.
