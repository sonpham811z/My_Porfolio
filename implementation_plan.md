# Premium Developer Portfolio — Implementation Plan

## Goal

Build a handcrafted, cinematic developer portfolio inspired by the visual quality of [heikkihellgren.dev](https://heikkihellgren.dev/) — with oversized typography, immersive scrolling, interactive canvas background, and editorial composition. The site targets a junior/early-career software engineer and should feel authentic, premium, and engineering-focused.

---

## Design Analysis — Inspiration Reference

From analyzing heikkihellgren.dev:

| Aspect | Pattern |
|---|---|
| **Background** | Pure black `#000000` with deep navy/indigo glow accents |
| **Typography** | Inter font, oversized hero text (~72-96px), clean hierarchy |
| **Layout** | Centered content, generous whitespace, editorial flow |
| **Navigation** | Floating circular nav (bottom-right) with staggered menu |
| **Hero** | Fullscreen, portrait with radial glow, typewriter role text, CTA buttons |
| **Motion** | Scroll-triggered reveals, fade-in, staggered text, subtle parallax |
| **Cards** | Rounded corners, subtle borders, hover glow effects |
| **Skills** | Tag/pill-based, categorized groups |
| **Blog** | Medium RSS feed, clean editorial list |

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework + SSR/SSG |
| TypeScript | Type safety |
| TailwindCSS v4 | Styling |
| Framer Motion | Animations |
| shadcn/ui | Base UI components |
| MDX / Markdown | Content management |
| Canvas API | Interactive hero background |

---

## Open Questions

> [!IMPORTANT]
> **Personal Information Needed**
> Before I begin coding, I need some information for the portfolio content:
> 1. **Your name** — for the hero section and metadata
> 2. **Your role/title** — e.g., "Software Engineer", "Full-Stack Developer"
> 3. **A short bio** — 2-3 sentences about yourself
> 4. **Social links** — GitHub, LinkedIn, Medium, Twitter/X, email
> 5. **GitHub username** — for dynamic repo fetching
> 6. **Medium username** — for blog post fetching (or RSS URL)
> 7. **Any real projects** you'd like featured (name, description, tech stack, links)
> 8. **Skills/technologies** you actually know
> 9. **Work experience / education** — internships, university, freelance, etc.
> 
> I will use **placeholder content** for now and structure everything in easily-editable config files so you can update them later.

> [!IMPORTANT]
> **TailwindCSS Version Confirmation**
> You specified TailwindCSS. The latest is **v4** which has a new CSS-first configuration approach. Should I use:
> - **TailwindCSS v4** (latest, CSS-first config) — recommended
> - **TailwindCSS v3** (classic `tailwind.config.ts` approach) — more tutorials available
> 
> I'll default to **v4** unless you say otherwise.

---

## Proposed Architecture

```
d:\UIT\Porfolio\
├── public/
│   ├── fonts/                    # Self-hosted Inter font
│   ├── images/                   # Static images (portrait, OG image)
│   └── resume.pdf
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout (fonts, metadata, providers)
│   │   ├── page.tsx              # Main landing page (section composition)
│   │   ├── globals.css           # Global styles + Tailwind config
│   │   └── not-found.tsx         # Custom 404
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.tsx    # Floating circular nav
│   │   │   ├── Footer.tsx        # Minimal footer
│   │   │   └── SectionWrapper.tsx # Reusable section container
│   │   ├── sections/
│   │   │   ├── Hero.tsx          # Fullscreen hero
│   │   │   ├── About.tsx         # About section
│   │   │   ├── Experience.tsx    # Timeline/journey
│   │   │   ├── Projects.tsx      # Case study cards
│   │   │   ├── Skills.tsx        # Categorized skill tags
│   │   │   ├── Blog.tsx          # Medium RSS feed
│   │   │   └── Contact.tsx       # Contact form + links
│   │   ├── ui/                   # shadcn/ui components
│   │   └── canvas/
│   │       └── StarField.tsx     # Interactive canvas background
│   ├── lib/
│   │   ├── utils.ts              # shadcn utility (cn)
│   │   ├── animations.ts         # Reusable Framer Motion variants
│   │   ├── github.ts             # GitHub API fetcher
│   │   └── medium.ts             # Medium RSS parser
│   ├── data/
│   │   ├── personal.ts           # Name, bio, social links
│   │   ├── experience.ts         # Work/education timeline
│   │   ├── projects.ts           # Project case studies
│   │   ├── skills.ts             # Categorized skills
│   │   └── navigation.ts        # Nav items config
│   ├── hooks/
│   │   ├── useScrollReveal.ts    # Scroll-triggered animations
│   │   ├── useMousePosition.ts   # Mouse tracking for canvas
│   │   └── useSectionInView.ts   # Active section tracking
│   └── types/
│       └── index.ts              # Shared TypeScript interfaces
├── components.json               # shadcn/ui config
├── next.config.ts                # Next.js config
├── tailwind.config.ts            # Tailwind config (if v3)
├── tsconfig.json
├── package.json
└── README.md
```

---

## Proposed Changes

### Phase 1 — Project Scaffolding

#### [NEW] Next.js Project Initialization
- Run `npx -y create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --turbopack --import-alias "@/*" --use-npm`
- Initialize shadcn/ui: `npx shadcn@latest init`
- Install dependencies: `framer-motion`, `rss-parser` (for Medium), `lucide-react`

---

### Phase 2 — Design System & Foundation

#### [NEW] [globals.css](file:///d:/UIT/Porfolio/src/app/globals.css)
- Custom CSS variables for the color palette:
  - `--bg-primary: #000000` (pure black)
  - `--bg-secondary: #0a0a0f` (near-black with blue tint)
  - `--accent-blue: #1e3a5f` (deep navy)
  - `--accent-glow: #3b82f6` (soft blue glow)
  - `--text-primary: #ffffff`
  - `--text-secondary: #a0a0b0` (muted gray)
- Inter font integration via `@font-face` or Google Fonts
- Custom scrollbar styling (thin, dark)
- Smooth scroll behavior
- Selection color styling

#### [NEW] [animations.ts](file:///d:/UIT/Porfolio/src/lib/animations.ts)
Centralized Framer Motion animation variants:
- `fadeInUp` — standard reveal (opacity 0→1, y 30→0)
- `fadeInDown` — top reveal
- `staggerContainer` — parent for staggered children
- `staggerChild` — individual child animation
- `blurReveal` — blur-to-focus text reveal (filter blur 10→0)
- `scaleIn` — subtle scale 0.95→1
- `slideInLeft` / `slideInRight` — horizontal reveals
- `letterReveal` — per-letter animation for hero text

#### [NEW] [types/index.ts](file:///d:/UIT/Porfolio/src/types/index.ts)
TypeScript interfaces:
- `Project` — title, description, tech, challenges, links, image
- `Experience` — role, company, period, description, technologies, type (work/education/freelance)
- `Skill` — name, category, proficiency
- `BlogPost` — title, excerpt, url, date, readingTime
- `NavItem` — label, href, icon
- `PersonalInfo` — name, title, bio, socials, email

---

### Phase 3 — Data Layer

#### [NEW] [data/personal.ts](file:///d:/UIT/Porfolio/src/data/personal.ts)
```typescript
export const personalInfo = {
  name: "Your Name",
  title: "Software Engineer",
  roles: ["Software Engineer", "Full-Stack Developer", "Problem Solver"],
  bio: "A passionate software engineer...",
  email: "your@email.com",
  socials: { github: "...", linkedin: "...", medium: "..." },
  resumeUrl: "/resume.pdf",
};
```

#### [NEW] [data/experience.ts](file:///d:/UIT/Porfolio/src/data/experience.ts)
Structured timeline entries with types: `education`, `internship`, `freelance`, `project`, `opensource`

#### [NEW] [data/projects.ts](file:///d:/UIT/Porfolio/src/data/projects.ts)
Project case studies with full metadata

#### [NEW] [data/skills.ts](file:///d:/UIT/Porfolio/src/data/skills.ts)
Categorized skills: Frontend, Backend, Cloud, DevOps, Databases, AI/ML, Tools

#### [NEW] [data/navigation.ts](file:///d:/UIT/Porfolio/src/data/navigation.ts)
Navigation configuration with icons

---

### Phase 4 — Core Components

#### [NEW] [components/canvas/StarField.tsx](file:///d:/UIT/Porfolio/src/components/canvas/StarField.tsx)
Interactive HTML Canvas background:
- Particle system with ~150 stars
- Mouse-reactive parallax (particles shift based on cursor position)
- Slow ambient drift animation
- Connection lines between nearby particles (constellation effect)
- Monochrome palette with subtle navy blue highlights
- Performance-optimized with `requestAnimationFrame`
- Responsive canvas sizing
- Fade-in on mount

#### [NEW] [components/layout/Navigation.tsx](file:///d:/UIT/Porfolio/src/components/layout/Navigation.tsx)
Floating navigation (bottom-right):
- Circular toggle button with hamburger/close icon
- Staggered menu items appearing on toggle
- Active section highlighting via Intersection Observer
- Smooth scroll to section on click
- Framer Motion `AnimatePresence` for open/close

#### [NEW] [components/layout/SectionWrapper.tsx](file:///d:/UIT/Porfolio/src/components/layout/SectionWrapper.tsx)
Reusable section container:
- Consistent padding/max-width
- Section ID for navigation
- Scroll-triggered reveal animation
- Optional custom className

#### [NEW] [components/layout/Footer.tsx](file:///d:/UIT/Porfolio/src/components/layout/Footer.tsx)
Minimal footer with copyright and social links

---

### Phase 5 — Section Components

#### [NEW] [components/sections/Hero.tsx](file:///d:/UIT/Porfolio/src/components/sections/Hero.tsx)
Fullscreen cinematic hero:
- `StarField` canvas background (full viewport)
- Oversized heading: "Hello, I'm **[Name]**." (~80-96px)
- Typewriter-style role rotation: "I am a **[Role]**"
- Fade-in + blur reveal animations on load
- CTA buttons: "Get to know me" + "Contact me"
- Social links row (GitHub, LinkedIn, etc.)
- Animated scroll-down indicator (chevron bounce)
- Subtle radial gradient glow behind text area
- Deep navy blue accent lighting

#### [NEW] [components/sections/About.tsx](file:///d:/UIT/Porfolio/src/components/sections/About.tsx)
- Large section heading with scroll reveal
- 2-column layout: text + portrait placeholder
- Concise bio paragraphs with staggered reveal
- Quick facts sidebar (location, role, interests)
- Subtle accent line decoration

#### [NEW] [components/sections/Experience.tsx](file:///d:/UIT/Porfolio/src/components/sections/Experience.tsx)
Growth-focused timeline:
- Vertical timeline with subtle line + dots
- Entries categorized by type (education, internship, project, etc.)
- Each entry: role, organization, period, description, tech pills
- Framing around growth/learning (not corporate resume)
- Scroll-triggered staggered reveals

#### [NEW] [components/sections/Projects.tsx](file:///d:/UIT/Porfolio/src/components/sections/Projects.tsx)
Case-study style cards:
- Alternating left/right layouts (editorial feel)
- Project image/screenshot area (placeholder with gradient)
- Title, description, technical challenges
- Technology pills
- GitHub + Demo links
- Hover: subtle scale + border glow
- Staggered scroll reveal

#### [NEW] [components/sections/Skills.tsx](file:///d:/UIT/Porfolio/src/components/sections/Skills.tsx)
Categorized skill display:
- Category groups with headings (Frontend, Backend, Cloud, etc.)
- Modern tag/pill design (rounded, subtle border)
- Proficiency indicated by opacity or fill variation (not progress bars)
- Staggered pill reveal animation
- Clean grid layout

#### [NEW] [components/sections/Blog.tsx](file:///d:/UIT/Porfolio/src/components/sections/Blog.tsx)
Medium RSS integration:
- Server-side fetch of Medium RSS feed
- Editorial post cards: large title, excerpt, date, reading time
- Hover: subtle underline + color transition
- "View all posts" link to Medium profile
- Graceful fallback if feed unavailable

#### [NEW] [components/sections/Contact.tsx](file:///d:/UIT/Porfolio/src/components/sections/Contact.tsx)
Minimal contact section:
- Large heading: "Let's Connect"
- Email CTA button with hover glow
- Social links with hover animations
- Simple contact form (name, email, message) — client-side only for now
- Spacious, elegant layout

---

### Phase 6 — Page Composition & Polish

#### [MODIFY] [layout.tsx](file:///d:/UIT/Porfolio/src/app/layout.tsx)
- Inter font configuration
- Full metadata (title, description, OpenGraph, Twitter cards)
- Dark background body styling
- Smooth scroll CSS

#### [MODIFY] [page.tsx](file:///d:/UIT/Porfolio/src/app/page.tsx)
- Compose all sections in order:
  1. Hero
  2. About
  3. Experience
  4. Projects
  5. Skills
  6. Blog
  7. Contact
- Floating Navigation overlay
- Footer

#### [NEW] [not-found.tsx](file:///d:/UIT/Porfolio/src/app/not-found.tsx)
Custom 404 with consistent styling

---

## Animation System

All animations are centralized in `lib/animations.ts` and consumed via reusable hooks:

| Animation | Where Used | Behavior |
|---|---|---|
| `blurReveal` | Hero heading | Text starts blurred, sharpens on load |
| `letterReveal` | Hero name | Per-letter staggered appearance |
| `fadeInUp` | All sections | Standard scroll reveal |
| `staggerContainer/Child` | Skills, Experience | Children animate sequentially |
| `scaleIn` | Project cards | Subtle scale on scroll enter |
| Typewriter | Hero role text | Cycling through roles with typing effect |
| Scroll indicator | Hero bottom | Gentle bounce loop |
| Parallax | Canvas stars | Mouse-reactive depth layers |

---

## Color Palette

| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#000000` | Page background |
| `--bg-elevated` | `#0a0a12` | Card/section backgrounds |
| `--bg-subtle` | `#111118` | Hover states |
| `--accent` | `#3b82f6` | Primary accent (blue) |
| `--accent-deep` | `#1e3a5f` | Deep navy accents |
| `--accent-glow` | `rgba(59,130,246,0.15)` | Glow effects |
| `--text-primary` | `#ffffff` | Headings |
| `--text-secondary` | `#a0a0b8` | Body text |
| `--text-muted` | `#555566` | Subtle text |
| `--border` | `rgba(255,255,255,0.08)` | Subtle borders |

---

## Responsive Strategy

| Breakpoint | Behavior |
|---|---|
| Mobile (<768px) | Single column, smaller type, stacked layouts, hamburger nav |
| Tablet (768-1024px) | Two-column where appropriate, adjusted spacing |
| Desktop (>1024px) | Full editorial layouts, large typography, all interactions |

Mobile-specific adaptations:
- Hero text scales down to ~40-48px
- Project cards stack vertically
- Navigation becomes a bottom sheet
- Canvas particles reduced for performance
- Touch-friendly tap targets (min 44px)

---

## SEO Implementation

- Semantic HTML5 (`<main>`, `<section>`, `<article>`, `<header>`, `<footer>`)
- Single `<h1>` in Hero, proper heading hierarchy
- OpenGraph meta tags (title, description, image, url)
- Twitter Card meta tags
- JSON-LD structured data (Person schema)
- Alt text on all images
- `robots.txt` and `sitemap.xml`
- Performance: lazy loading images, optimized canvas, code splitting

---

## Verification Plan

### Automated Tests
- `npm run build` — ensure production build succeeds
- `npm run lint` — no ESLint errors
- Lighthouse audit via browser (target: 90+ all categories)

### Manual Verification
- Visual inspection across desktop/tablet/mobile viewports
- Animation smoothness check (60fps target)
- Canvas performance on lower-end devices
- Navigation functionality (all section links work)
- Blog feed loading (Medium RSS)
- Contact form submission
- Responsive breakpoint testing via browser dev tools

### Browser Testing
- Chrome (primary)
- Firefox
- Safari (if accessible)
- Mobile Chrome/Safari

---

## Estimated File Count

~30 files total across the project structure. Each file is focused, well-typed, and documented with inline comments for maintainability.
