# Ignitus Poietik

**Ignite. Create. Solve.**

Official website for **Ignitus Poietik**, a Ghana-based technology company and software startup bridging practical digital product engineering with hands-on developer education.

> **Core Philosophy:** Understand a problem. Create a solution. Make an impact.

---

## Company Divisions

1. **Digital Solutions** — Software engineering for small and medium-sized businesses, startups, food vendors, bakeries, restaurants, retailers, educational institutions, and organisations. Services span responsive websites, full-stack web applications, online ordering and e-commerce systems, custom business software, booking and management systems, UI/UX prototyping, API and local payment integrations, ongoing maintenance, and the **Student Entrepreneur Pack** for verified student ventures.
2. **Poietik Academy** ([poietik-academy.vercel.app](https://poietik-academy.vercel.app/)) — Practical technology education starting with the **WebTech** programme (**HTML**, **CSS**, **JavaScript**, **Git**, and **GitHub**), with additional programmes introduced as the Academy grows.

---

## Website Features

- **Frameless Interactive 3D Hero (`IgnitionCoreCanvas`)**: A multi-layer Three.js WebGL core rendered directly onto the hero canvas with pointer-capture drag inertia, subtle cursor tilt, `ResizeObserver` sizing, GPU resource cleanup, and `prefers-reduced-motion` support—without wheel-zoom scroll hijacking.
- **Smooth Scroll & Motion**: Lenis smooth scrolling synchronized with GSAP `ScrollTrigger`, paired with Framer Motion tab indicator transitions (`DigitalSolutionsSection`) and entrance choreography (`HeroSection`).
- **Live Client Demonstration Showcase (`DemoShowcaseSection`)**: Inline live preview frame for deployed client demonstrations—**Big Bakery** ([b-bakery-tan.vercel.app](https://b-bakery-tan.vercel.app/)) and **Chillies-Pepperoni** ([chillies-pepproni.vercel.app](https://chillies-pepproni.vercel.app/))—featuring Desktop / Mobile (`390px`) viewport toggles, scroll-safe opt-in interaction locking, and direct external launch links.
- **Contextual Multi-Track Inquiry Flow (`ContactSection`)**: Section CTAs route directly into a unified inquiry composer that pre-selects the relevant track (`Digital Solutions`, `Book a Demo`, `Student Entrepreneur Pack`, or `Poietik Academy`) and service focus, validates input client-side, and compiles structured messages into pre-filled WhatsApp (`wa.me`) and `mailto:` handoff links alongside one-click copy helpers.
- **Modular Component CSS Architecture**: Shared design tokens in `src/styles/tokens.css` and base primitives in `src/styles/global.css`, with every UI component paired with its own dedicated `.css` file.

---

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 8
- **3D & Graphics:** Three.js
- **Animation & Scroll:** Framer Motion, GSAP (`ScrollTrigger`), Lenis
- **Icons:** Lucide React
- **Linting:** ESLint 10

---

## Project Structure

```text
ignitus-poietik/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── assets/
    │   ├── logo-b-removed.png
    │   ├── logo.png
    │   ├── logo_darkbg-removed.png
    │   └── logo_darkbg.png
    ├── data/
    │   └── siteContent.js
    ├── styles/
    │   ├── tokens.css
    │   └── global.css
    └── components/
        ├── AcademySection.jsx / .css
        ├── ContactSection.jsx / .css
        ├── DemoShowcaseSection.jsx / .css
        ├── DigitalSolutionsSection.jsx / .css
        ├── Footer.jsx / .css
        ├── HeroSection.jsx / .css
        ├── IgnitionCoreCanvas.jsx / .css
        ├── Navbar.jsx / .css
        ├── PhilosophyScrollSection.jsx / .css
        ├── StudentPackSection.jsx / .css
        └── TeamSection.jsx / .css
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the Vite development server
npm run dev

# Run ESLint across the project
npm run lint

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Team

- **Nathaniel Addae Marfo** — Founder & CEO / Full-Stack Developer ([LinkedIn](https://www.linkedin.com/in/nathaniel-addae-marfo-24348a348))
- **Louis Simpson** — Business Development & Client Relations ([LinkedIn](https://www.linkedin.com/in/louis-simpson-b38906346/))
- **Mckeown Julius Ofori** — Software Developer (MERN Stack) ([LinkedIn](https://www.linkedin.com/in/ofori-mckeown-julius-67b353323/))
- **Esther Obeng** — Communications & Marketing ([TikTok](https://www.tiktok.com/@esther92gmail.com2))

---

## Contact & Channels

- **WhatsApp / Phone:** `0548136155` ([wa.me/233548136155](https://wa.me/233548136155))
- **Email:** `ignituspoietik@gmail.com`
- **TikTok:** [@ignituspoietik](https://www.tiktok.com/@ignituspoietik)
- **Poietik Academy Portal:** [poietik-academy.vercel.app](https://poietik-academy.vercel.app/)
