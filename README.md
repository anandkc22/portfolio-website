# Anand KC — Full-Stack Web & AI Engineer Portfolio

Personal portfolio showcasing full-stack web engineering, applied Generative AI systems, and production architectures.

**Live:** [https://portfolio-website-anandkc.vercel.app](https://portfolio-website-anandkc.vercel.app)

## Highlights

- **Swiss Editorial Grid:** High-contrast brutalist-minimalist layout with asymmetrical section dividers, tabular metadata rails, and responsive typography (`Anton`, `Plus Jakarta Sans`, `JetBrains Mono`).
- **Interactive System Previews:** Staggered project showcase and slide-over architecture drawers for **SentinelOps**, **ClauseGuard**, and **DiffGraph**, detailing problem-to-solution design, stack tags, and implementation highlights.
- **Motion & Accessibility:** GPU-accelerated scroll reveals, kinetic marquee modulation, and pointer parallax built with GSAP (`ScrollTrigger`, `ScrollToPlugin`) and Motion, with automatic `prefers-reduced-motion` support.
- **Single-Source Content Model:** Typed data modules (`src/data/projects.ts`, `src/data/portfolio.ts`) driving sections, metadata, and unit tests.

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, PostCSS, Autoprefixer
- **Animation:** GSAP 3 (`ScrollTrigger`, `ScrollToPlugin`), Motion
- **Icons:** Lucide React
- **Testing & Linting:** Node.js built-in test runner (`node:test`), ESLint 9

## Project Structure

```text
├── app/
│   ├── globals.css          # Tailwind v4 theme tokens & custom clip-path utilities
│   ├── layout.tsx           # Root layout, Google Fonts, SEO & JSON-LD metadata
│   └── page.tsx             # Main portfolio page composition
├── components/
│   ├── CapabilitiesSection.tsx
│   ├── ExperienceSection.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── MarqueeTicker.tsx
│   ├── Navbar.tsx
│   └── ProjectsSection.tsx
├── lib/
│   └── gsap.ts              # GSAP plugin registration, parallax & counter helpers
├── public/
│   └── Anand-KC-Resume.pdf  # Served at /Anand-KC-Resume.pdf
└── src/
    ├── assets/images/       # Static portrait asset
    ├── data/                # Typed portfolio, experience, and project datasets + tests
    └── utils/               # Pure GSAP/anchor math helpers + tests
```

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run ESLint
npm run lint

# Run unit tests
npm test

# Build for production
npm run build
```

## Contact

- **GitHub:** [github.com/anandkc22](https://github.com/anandkc22)
- **LinkedIn:** [linkedin.com/in/anandkc22](https://linkedin.com/in/anandkc22)
- **Email:** [kcanand555@gmail.com](mailto:kcanand555@gmail.com)

## License

This project is licensed under the [MIT License](LICENSE).
