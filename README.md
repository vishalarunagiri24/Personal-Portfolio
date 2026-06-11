# Vishal Arunagiri — Portfolio

An editorial, techie personal portfolio built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **GSAP**. Near-black, minimal, huge display typography with a single terminal-green accent. Fully static — no backend required.

## ✨ Features

- **Editorial hero** — giant two-line name (second line text-stroke outlined) revealed with GSAP line masks, a ScrambleText eyebrow + cycling role prompt, corner tick marks, and a parallax accent glow
- **Numbered sections** (01 About → 05 Contact) with mono eyebrows and big statement headings
- **Count-up stats** (projects, model accuracy, …) triggered on scroll
- **Year-based journey timeline**, hairline-separated **stack rows** (icons grayscale → color on hover), and an **editorial work list** with index numbers and hover arrows
- Top **scroll-progress bar**; ScrollTrigger reveals via one `RevealGroup` wrapper so section markup stays server-rendered
- Respects `prefers-reduced-motion`; fully prerendered as static content

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (fully static)
```

## 🛠 Editing Content

All content lives in one place: [src/data/portfolio.ts](src/data/portfolio.ts) — profile, socials, skills, projects, experience, and education. Edit that file and the whole site updates.

## 📦 Structure

```
src/
├── app/            # layout, page, global styles (editor theme tokens)
├── components/     # Hero, Navbar, About, Experience, Skills, Projects, Contact, Footer
│                   # + RevealGroup (GSAP ScrollTrigger wrapper)
├── lib/            # gsap.ts — central GSAP plugin registration
└── data/           # portfolio.ts — single source of truth for all content
```

## ☁️ Deploy

Push to GitHub and import into [Vercel](https://vercel.com/new) — zero config needed.
