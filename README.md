# Hyperbolic — Open-Access AI Cloud Web Application

A clean, modular, high-performance React 19 + TypeScript + Tailwind CSS v4 web application recreating the **Hyperbolic** Open-Access AI Cloud experience with fluid 12-column responsive layout, GPU-composited scroll animations, and reusable data-driven components.

Built by **[Akinmoladun Damilare](https://github.com/Akinmoldun)**.

---

## Features

- **Hardware Curtain Reveal Hero**: Full-viewport (`100vh`) opening showcase featuring an intro 3D photorealistic GPU animation synchronized on the GPU compositor thread with an indigo wireframe blueprint overlay and continuous `2px` interactive action rail (`Run Inference`, `Access Compute`, `Provide Compute`).
- **Interactive Sections**:
  - **Trusted By Marquee**: Continuous institutional partner strip with synchronized SVG curve transition.
  - **Who We Help Accordion**: Smooth CSS grid-row expansion for Companies, Researchers, Data Centers, and Individuals.
  - **Advisor & User Testimonials**: Desktop horizontal accordion and mobile carousel with portraits and citations.
  - **Services Sticky Deck**: 3-card interactive showcase including a live sample Mixtral 8x7B inference prompt runner, a Supply/Demand GPU marketplace switcher, and an AI compiling runtime stack visual.
  - **Why Use Hyperbolic**: Animated dual 6-GPU wireframe circuit clusters, 5-pillar grid, and offscreen-paused bottom wireframe marquee bands.
  - **Updates, About & Legal Pages**: Blog/news rows, full `/about` story + team + investor marquee + circuit graphics, `/privacy`, `/terms`, `/privacy/faq`, and newsletter signup form validation.
- **Zero-Jank Scroll Performance**: Scroll-linked transforms run via `requestAnimationFrame` and GPU `translate3d` layer shifts with `IntersectionObserver` pausing offscreen infinite animations.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with fluid design tokens (`Acid Grotesk`, `KH Teka`, `Diatype Mono`)
- **Routing**: React Router v7
- **Icons & Motion**: Lucide React, Framer Motion (drawer overlay)

---

## Project Structure

```text
Hyperbolic/
├── index.html
├── LICENSE
├── README.md
├── package.json
├── public/
│   ├── fonts/
│   ├── images/
│   └── videos/
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── config/siteConfig.ts
    ├── data/
    │   ├── homeData.ts
    │   ├── aboutData.ts
    │   └── legalData.ts
    ├── components/
    │   ├── Navbar.tsx
    │   ├── HeroAndStickyGpu.tsx
    │   ├── Testimonials.tsx
    │   ├── Services.tsx
    │   ├── WhyHyperbolic.tsx
    │   ├── LatestUpdates.tsx
    │   ├── EndCta.tsx
    │   ├── Footer.tsx
    │   └── BrandMark.tsx
    ├── pages/
    │   ├── HomePage.tsx
    │   ├── AboutPage.tsx
    │   └── LegalPage.tsx
    ├── styles/globals.css
    └── utils/
        ├── interactive.ts
        └── interactive.test.ts
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server on http://localhost:3000
npm run dev

# Typecheck
npm run lint

# Build for production
npm run build
```

---

## Author & Attribution

- **Author**: Akinmoladun Damilare
- **GitHub**: [https://github.com/Akinmoldun](https://github.com/Akinmoldun)

## License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.
