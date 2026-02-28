# ITZFIZZ — Scroll-Driven Hero Animation

A premium, scroll-driven hero section built with **Next.js 14**, **Tailwind CSS**, and **GSAP ScrollTrigger**.

---

## 🎥 Features

| Feature | Details |
|---|---|
| **Scroll-driven animation** | Car glides, tilts, and scales tied directly to scroll progress |
| **Load animations** | Staggered GSAP timeline — letters, car spring, stats reveal |
| **Performance** | Only `transform` properties used — zero layout reflow |
| **Easing** | `scrub: 1.2`, `lerp()` interpolation, `back.out`, `power3.out` |
| **Vertical headline** | Letter-by-letter stagger — W E L C O M E I T Z F I Z Z |
| **Stats** | 4 impact metrics animate in one-by-one |

---

## 🏗 Tech Stack

- **Next.js 14** (App Router, `output: 'export'` for static hosting)
- **Tailwind CSS 3**
- **GSAP 3.12** + ScrollTrigger
- **React 18**

---

## 📁 Project Structure

```
itzfizz-hero/
├── app/
│   ├── globals.css       # Tailwind directives + custom styles
│   ├── layout.jsx        # Root layout (metadata)
│   └── page.jsx          # Home page entry
├── components/
│   ├── HeroSection.jsx   # All GSAP animations + layout
│   └── CarSVG.jsx        # Inline SVG overhead car
├── next.config.js        # output: 'export' for static build
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
```

---

## 🌐 Deploy to GitHub Pages

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: ITZFIZZ scroll hero"
git remote add origin https://github.com/YOUR_USERNAME/itzfizz-hero.git
git push -u origin main
```

### Step 2 — Install gh-pages

```bash
npm install --save-dev gh-pages
```

### Step 3 — Add deploy script to `package.json`

```json
"scripts": {
  "deploy": "next build && touch out/.nojekyll && gh-pages -d out --dotfiles"
}
```

### Step 4 — Deploy

```bash
npm run deploy
```

### Step 5 — Enable GitHub Pages

In your repo → **Settings → Pages → Source: `gh-pages` branch → `/root`**

Your site will be live at: `https://YOUR_USERNAME.github.io/itzfizz-hero/`

---

## 🎨 Animation Details

### Load Sequence (GSAP Timeline)
1. Corner labels fade in
2. Accent horizontal lines appear
3. Car springs in with `back.out(1.4)` ease
4. Headline letters stagger in one by one (0.055s apart)
5. Stats slide in from right (0.11s stagger)
6. Scroll hint fades in

### Scroll Animation (ScrollTrigger scrub)
- **Car**: translates X +260px, Y -40px, rotates -12°, scales to 0.75×
- **Letters**: parallel shift left, fade to 25% opacity
- **Stats**: drift right, fade out in first half of scroll
- **Glow**: expands and follows car movement
- All values use linear interpolation (`lerp`) for smooth easing

---

## 📄 Assignment Checklist

- [x] Hero section occupies 100vh
- [x] Letter-spaced headline: W E L C O M E I T Z F I Z Z
- [x] Impact metrics with % stats + descriptions
- [x] Smooth load animation (fade + stagger)
- [x] Stats animate in one by one with delay
- [x] Scroll-based animation tied to scroll progress
- [x] GSAP used for animations
- [x] Transform-only animations (no layout reflow)
- [x] Next.js + React
- [x] Tailwind CSS
- [x] Clean, readable, component-structured code
- [x] Deployable to GitHub Pages via `next export`
