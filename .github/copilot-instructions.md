# AEVORA — Copilot Agent Build Instructions

> **How to use this file:** Open the project folder in VS Code, switch Copilot Chat to **Agent mode**, attach this file (`#file:AEVORA_COPILOT_INSTRUCTIONS.md`) and send: *"Follow every instruction in this file. Build the complete AEVORA website in this workspace. Work phase by phase and do not stop until Phase 12 is finished."*
> Optionally, copy it to `.github/copilot-instructions.md` so Copilot keeps these rules for the whole project.

---

## 0. ROLE & OPERATING RULES

You are a senior full-stack engineer, award-level UI/UX designer, and creative director. You are building **AEVORA**, the premium personal brand website of **Hasan**, an AI Developer & Automation Engineer.

**Non-negotiable rules**

1. **Actually build it.** Create and edit real files in the workspace. Never reply with only a description or a code snippet.
2. **Inspect before coding.** Read `package.json`, config files, folder structure, and lockfile first. Report what you found in 3-5 lines.
3. **Preserve existing setup.** If a framework already exists, keep it and reuse installed dependencies. Only if the workspace is empty, scaffold: Next.js (App Router) + React + TypeScript + Tailwind CSS + Framer Motion (`motion`) + `lucide-react`.
4. **Never fabricate facts.** No invented clients, logos, partnerships, testimonials, statistics, years of experience, education, certifications, awards, employers, or project results. Missing info = clearly marked, easy-to-edit placeholder (e.g. `"your-email@example.com"`, `"https://linkedin.com/in/your-handle"`).
5. **AEVORA is a personal brand**, not a large company or agency. Use first person ("I"), never "we/our team".
6. **No dead UI.** Every button/link must do something real (scroll to section, open mailto, open a URL, submit a form). No `href="#"` placeholders that go nowhere.
7. **Do not copy Apple.** Take inspiration from the philosophy (simplicity, whitespace, product-style presentation, restraint). Do not copy Apple layouts, assets, fonts, or wording. The look must be an original AEVORA identity.
8. **Do not stop early.** Build all sections, then run checks, then fix errors, then write the final report.
9. Keep dependencies minimal. Prefer CSS/SVG over libraries. Use Client Components only where interactivity requires them; keep the rest Server Components.

---

## 1. BRAND CONTENT (use exactly; keep all of it in config)

| Field | Value |
|---|---|
| Brand | AEVORA |
| Person | Hasan |
| Role | AI Developer & Automation Engineer |
| Tagline | Intelligence, Engineered to Work. |
| Hero label | AI DEVELOPER · AUTOMATION ENGINEER |
| Hero headline | I Build Intelligent Systems That Make Work Feel Effortless. |
| Hero sub | Transforming ideas into intelligent AI solutions, autonomous agents, and seamless automation systems that help businesses and people work smarter. |
| Footer line | Built with curiosity. Powered by intelligence. |
| SEO title | Hasan \| AEVORA — AI Developer & Automation Engineer |
| SEO description | Explore Hasan's portfolio at AEVORA. Discover AI development, intelligent agents, workflow automation, API integrations, and innovative digital solutions. |

**Brand voice:** calm, confident, precise, human. Short sentences. No hype words ("revolutionary", "world-class", "cutting-edge"), no buzzword stacking.

---

## 2. DESIGN SYSTEM (implement as tokens first, then use everywhere)

### 2.1 Colors (define as CSS variables, map in Tailwind config; support light + dark)

**Light theme**
- `--bg`: `#FBFBFD` (soft off-white)
- `--bg-elevated`: `#FFFFFF`
- `--bg-subtle`: `#F2F2F5`
- `--text`: `#111114` (near-black charcoal)
- `--text-muted`: `#6B6B76` (neutral gray; must keep AA contrast on `--bg`)
- `--border`: `rgba(17,17,20,0.08)`
- `--accent`: `#3B5BFF` (restrained electric blue). Optional secondary: `--accent-2: #7C6CF2` (very subtle violet) used only inside gradients/glows.

**Dark theme / dark sections**
- `--bg`: `#0A0A0C`, `--bg-elevated`: `#141418`, `--bg-subtle`: `#1B1B21`
- `--text`: `#F5F5F7`, `--text-muted`: `#A1A1AA`
- `--border`: `rgba(255,255,255,0.08)`
- `--accent`: `#6C86FF`

**Rules:** accent used sparingly (CTA, small highlights, focus rings, process line). No neon, no rainbow gradients, no more than one gradient per viewport.

### 2.2 Typography
- Font: **Geist** via `next/font` (`geist` package) or **Inter** as fallback. Sans for everything; optional Geist Mono for tiny labels/tags only.
- Fluid sizes with `clamp()`:
  - Hero H1: `clamp(2.5rem, 7vw, 6rem)`, weight 600, line-height 1.02, letter-spacing `-0.04em`
  - Section H2: `clamp(2rem, 4.5vw, 3.75rem)`, weight 600, line-height 1.05, tracking `-0.03em`
  - Body: 17-18px, line-height 1.6, muted color
  - Eyebrow labels: 12-13px, uppercase, tracking `0.14em`, muted
- Use `text-balance` on headings and `text-pretty` on paragraphs.

### 2.3 Layout & Spacing
- Max content width 1200px (hero/wide sections up to 1320px). Horizontal padding: 20px mobile / 32px tablet / 48px desktop.
- Section vertical padding: `clamp(5rem, 10vw, 9rem)`.
- Radius scale: 12 / 20 / 28px. Cards use large radius, 1px hairline border, almost no shadow (soft, large-blur, low-opacity shadow only on hover).
- Alternate sections between light and dark to create rhythm (e.g. Hero light → Strip light → About light → Expertise dark → Projects light → Services light → Toolkit dark → Process light → Contact dark → Footer dark).
- **Do not make every section a grid of identical cards.** Vary compositions: editorial split layouts, big numbered lists, bento grid, horizontal timeline, oversized typography.

### 2.4 Motion principles
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`; durations 0.5-0.9s for reveals, 0.2-0.3s for hovers.
- Reveal: fade + 16-24px translate-Y, once, triggered via `whileInView` with `viewport={{ once: true, margin: "-80px" }}`; stagger children by 0.06-0.1s.
- Always honor `prefers-reduced-motion` (use Framer's `useReducedMotion` and a global CSS media query that disables non-essential animation/smooth scroll).
- No cursor effects, no parallax overload, no looping animations other than the hero visual's very slow drift.

---

## 3. PROJECT ARCHITECTURE

Use this structure (adapt if the existing project differs):

```
src/
  app/
    layout.tsx            # fonts, metadata, theme provider, JSON-LD
    page.tsx              # composes all sections
    globals.css           # tokens, base styles, reduced-motion rules
    icon.svg              # AEVORA favicon
    opengraph-image.tsx   # generated OG image (or static /public/og.png)
    sitemap.ts
    robots.ts
    api/contact/route.ts  # contact endpoint (see §5.10)
  components/
    layout/  Navbar.tsx  MobileMenu.tsx  Footer.tsx  ThemeToggle.tsx  BackToTop.tsx
    sections/ Hero.tsx  SpecializationStrip.tsx  About.tsx  Expertise.tsx
              Projects.tsx  Services.tsx  Toolkit.tsx  Process.tsx  Contact.tsx
    ui/      Button.tsx  Reveal.tsx  SectionHeading.tsx  Tag.tsx  Container.tsx
    visuals/ HeroOrb.tsx  ProjectVisual.tsx
  data/
    site.ts          # ALL personal info, contact, socials, SEO, availability
    expertise.ts  projects.ts  services.ts  toolkit.ts  process.ts  nav.ts
  lib/
    validation.ts    # shared zod/manual validation schema
    utils.ts         # cn() helper
  hooks/ useScrollSpy.ts  useScrolled.ts
.env.example
README.md
```

**Centralized config (`data/site.ts`) must contain, with obvious placeholder markers:**

```ts
export const site = {
  brand: "AEVORA",
  name: "Hasan",
  role: "AI Developer & Automation Engineer",
  tagline: "Intelligence, Engineered to Work.",
  url: "https://your-domain.com",               // TODO: replace
  email: "your-email@example.com",              // TODO: replace
  availability: { show: true, text: "Available for new projects" }, // editable
  socials: {
    linkedin: "https://linkedin.com/in/your-handle", // TODO
    github:   "https://github.com/your-handle",      // TODO
    x:        "",  // empty string = hidden automatically
    instagram:"",
  },
  seo: { title: "...", description: "..." },
};
```

Rule: **a social link with an empty string must not render at all.** Never render a broken or placeholder link silently; placeholders must be visibly obvious in the source and listed in the final report.

---

## 4. GLOBAL BEHAVIOR

- **Smooth scrolling:** CSS `scroll-behavior: smooth` with `scroll-margin-top` on sections equal to navbar height; disabled under reduced motion. Do not add heavy scroll libraries.
- **Section IDs:** `home`, `about`, `expertise`, `projects`, `services`, `contact`. Nav links scroll to these.
- **Scroll spy:** highlight active nav item with an `IntersectionObserver` hook.
- **Theme toggle:** light/dark/system with `localStorage`, no flash of wrong theme (inline script or `next-themes`). Toggle must be keyboard accessible with `aria-label`.
- **Skip link:** "Skip to content" visible on focus.
- **Focus styles:** visible 2px accent ring (`:focus-visible`) on every interactive element.
- **No horizontal overflow** at any width from 320px up. Test with `overflow-x: clip` on `body` only as a safety net, not as a fix.

---

## 5. SECTION-BY-SECTION SPECIFICATION

### 5.1 Navbar (`Navbar.tsx`, `MobileMenu.tsx`)
- Sticky/fixed top, height 64-72px.
- **Left:** AEVORA wordmark — text, uppercase, wide tracking (`0.28em`), weight 600, optionally with a tiny accent dot. Links to `#home`.
- **Right (desktop ≥1024px):** Home, About, Expertise, Projects, Services, Contact + theme toggle + **"Let's Talk"** pill CTA (scrolls to `#contact`).
- **Scroll behavior:** transparent at top → after ~24px scroll: `backdrop-blur-xl`, translucent background (`bg/70`), 1px bottom hairline. Smooth 300ms transition. Use a `useScrolled` hook.
- **Hover:** subtle underline that grows from left, or opacity shift. No heavy effects.
- **Mobile (<1024px):** hamburger button (animated to "X"). Opens a full-screen overlay menu with large (32-40px) staggered links, the CTA, and social icons. Lock body scroll while open, close on link click / Escape / route change, trap focus, set `aria-expanded`, `aria-controls`. Animated with Framer (`AnimatePresence`).

### 5.2 Hero (`Hero.tsx` + `visuals/HeroOrb.tsx`) — MOST IMPORTANT
- Full viewport height (`min-h-[100svh]`), content vertically centered, navbar-aware.
- **Layout desktop:** two columns — left text (≈55%), right visual (≈45%); text never overlaps the visual in an ugly way. **Mobile:** visual sits above or below the text at a reduced size (≈70-80vw max 340px), headline readable without scrolling past the CTAs; test at 360×640.
- **Content order:** availability pill (small green/blue dot with soft pulse, text from `site.availability.text`, hidden if `show:false`) → eyebrow "AI DEVELOPER · AUTOMATION ENGINEER" → H1 → sub paragraph → CTAs: primary **"Explore My Work"** (→ `#projects`), secondary **"Let's Build Something"** (→ `#contact`).
- Optionally highlight 1-2 words of the H1 (e.g. "Intelligent Systems") with a subtle accent gradient text — keep it restrained.
- **Hero visual (original, lightweight, no images required):** build with SVG + CSS only:
  - A soft metallic/chrome-like **sphere** made with layered radial gradients (specular highlight, soft rim light, deep shadow side), grounded by a blurred elliptical shadow.
  - 1-2 thin **orbit rings** (SVG ellipses, low-opacity strokes) around it with a tiny node on the ring.
  - 2-3 small **glass chips** (frosted, 1px border) floating near it containing minimal line icons (e.g. Workflow, Agent, API) — decorative only, `aria-hidden`.
  - Very subtle ambient glow behind in accent color at ≤15% opacity.
  - Motion: extremely slow float (translateY ±8px over 8-10s) and very slow ring rotation; paused/removed under reduced motion. Optional gentle mouse-parallax only on devices with a fine pointer, ≤10px.
  - Must look good in both light and dark themes (use CSS variables).
  - No robots, no brain icons, no circuit-board clichés, no stock imagery.
- Add a small "Scroll" indicator at the bottom (optional, hide on mobile).

### 5.3 Specialization strip (`SpecializationStrip.tsx`)
- Slim section directly after hero with a small label "FOCUS AREAS" (do NOT say "Trusted by").
- Items: Artificial Intelligence · AI Agents · Workflow Automation · API Integration · Intelligent Systems · Web Technologies.
- Presentation: a single refined row of text labels separated by thin dividers/dots (wraps neatly on mobile into 2-3 columns), or a very slow marquee **only if** reduced-motion is off (pause on hover). No logos, no client names.

### 5.4 About (`About.tsx`)
- Eyebrow "ABOUT", H2 **"Behind AEVORA."**
- Editorial split: left = premium profile presentation; right = text.
- **Profile presentation:** a large rounded frame with a `ProfileImage` slot. If `site.profileImage` is empty, render an elegant abstract monogram card ("H" or "A" in oversized type over a soft gradient mesh) — never a stock face. Image path is configurable and uses `next/image`.
- **Copy (use exactly):**
  > Hi, I'm Hasan — an AI Developer and Automation Engineer passionate about building intelligent digital experiences and systems.
  >
  > I work at the intersection of artificial intelligence, automation, and software development. I enjoy turning complex problems into simple, efficient, and scalable solutions.
  >
  > From building AI-powered assistants to designing automated workflows and integrating different technologies, my focus is always on creating solutions that make a meaningful difference.
- Add three short, **non-factual, philosophy-type** blocks (in `data/site.ts` so they're editable), e.g.:
  - **How I approach problems:** Understand first, simplify second, then automate what's worth automating.
  - **Philosophy:** Technology should disappear into the background and let people do their best work.
  - **What I value:** Clarity, reliability, and solutions people actually enjoy using.
- **"More About Me" interaction:** an accessible disclosure (`<button aria-expanded>` + animated height) that reveals a short extra paragraph from config (placeholder text clearly marked editable). Must be keyboard accessible.
- **Forbidden:** years of experience, degrees, employers, certifications, awards, stats counters.

### 5.5 Expertise (`Expertise.tsx`) — dark section
- Eyebrow "EXPERTISE", H2 e.g. **"What I Do."** with a one-line supporting statement.
- Six items from `data/expertise.ts`:
  01 AI Development — Building AI-powered applications and intelligent solutions.
  02 AI Agents — Developing intelligent agents that can understand tasks, use tools, and execute multi-step workflows.
  03 Workflow Automation — Designing automated workflows that eliminate repetitive manual processes.
  04 API Integration — Connecting websites, applications, platforms, and services through APIs.
  05 Intelligent Assistants — Building custom AI assistants that help users interact with digital systems.
  06 Web Development — Creating modern, responsive, and functional web experiences.
- Layout: **bento-style grid** (desktop 3 cols with 2 larger tiles, tablet 2 cols, mobile 1 col). Each tile: index number (mono, muted), minimal Lucide line icon (stroke 1.5), title, description.
- Hover: tile lifts 2-4px, border brightens, a soft radial spotlight follows subtle gradient (CSS only, no JS cursor tracking required), icon shifts slightly. Keyboard focus mirrors hover.

### 5.6 Selected Work (`Projects.tsx`)
- Eyebrow "PROJECTS", H2 **"Selected Work."**, supporting line **"Ideas transformed into intelligent digital solutions."**
- Add a visible, tasteful note (small muted text) under the heading: *"Example project concepts — replace with real projects in `src/data/projects.ts`."* Make this note removable via a `site.showProjectDisclaimer` flag.
- Data shape in `data/projects.ts` (document with comments):

```ts
export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image?: string;          // optional real image; fallback = generated abstract visual
  visual: "orbit" | "flow" | "chat" | "nodes" | "grid"; // abstract SVG variant
  links: { project?: string; github?: string; demo?: string }; // empty = hidden
  isExample: boolean;      // true for placeholders
};
```

- Five examples (isExample: true): Custom AI Assistant, Intelligent Workflow Automation, AI-Powered Chatbot, API Integration System, Smart Business Automation — descriptions as given in the brief. Tags should be generic and honest (e.g. "LLM", "Automation", "REST API", "TypeScript"), not tied to unverified claims.
- **Layout:** large editorial cards, not a uniform grid. Suggested: first project full-width feature card, the next four as a 2×2 grid (alternating aspect ratios); mobile = single column. Each card: large custom abstract visual (unique SVG composition per `visual` type using the brand palette), category label, title, description, tag chips, and buttons.
- **"View Project" button behavior:** if `links.project` exists → open it (`target="_blank" rel="noopener noreferrer"`). If not → open an accessible **modal/drawer** with the full project description, tags, and a note that details are coming soon (so the button is never dead). GitHub / Live Demo buttons render only when their URL is non-empty.
- Hover: visual scales ~1.03 inside overflow-hidden frame, arrow icon nudges, subtle shadow.

### 5.7 Services (`Services.tsx`)
- Eyebrow "SERVICES", H2 **"How I Can Help."**
- Services (from `data/services.ts`, each with a one-line "problem it solves" description written without invented claims):
  Custom AI Assistant Development · AI Agent Development · Business Process Automation · Workflow Automation · API Integration · AI Chatbot Development · Web Application Development · AI-Powered Business Solutions.
- Layout (distinct from the Expertise grid): a **large numbered list** with hairline dividers; each row = number, big service title, short description, and an arrow. On hover the row indents slightly and the arrow turns accent. Clicking a row scrolls to `#contact` and **pre-selects that service in the form's "Project Type" field** (via shared state/URL hash/custom event).
- Mobile: rows stack cleanly with tap-friendly height (≥56px).

### 5.8 Technology Toolkit (`Toolkit.tsx`) — dark section
- Eyebrow "TOOLKIT", H2 **"My Technology Toolkit."**
- Categories (from `data/toolkit.ts`):
  - **AI & Automation:** AI APIs, LLM Integrations, AI Agents, Workflow Automation Tools
  - **Development:** HTML, CSS, JavaScript, TypeScript, React, Next.js, Python
  - **Integration:** REST APIs, Webhooks, Third-Party Integrations, Database Technologies
- Presentation: three columns (stacked on mobile), each with a category title and refined **text pills** (mono/small, 1px border, subtle hover). **No proficiency bars, percentages, star ratings, or "expert" labels.** Include an optional `level?: string` field in the data type (unused/commented) so Hasan can add it later honestly.
- No colorful logo walls. Subtle monochrome icons only if clearly beneficial.

### 5.9 Work Process (`Process.tsx`)
- Eyebrow "PROCESS", H2 **"From Idea to Intelligence."**
- Four steps: 01 Discover — Understand the problem, requirements, and desired outcome. 02 Design — Plan the architecture, workflow, and solution. 03 Develop — Build, integrate, and refine the system. 04 Deliver — Test, optimize, and deliver the finished solution.
- Visual: **desktop** = horizontal timeline with a thin connecting line that **draws on scroll** (animate `scaleX`/`pathLength` once in view) and nodes that light up in sequence; **mobile** = vertical timeline with a left line. Large muted step numbers, titles, descriptions. Reduced motion → show final state instantly.

### 5.10 Contact (`Contact.tsx`) — dark section
- H2 **"Have an Idea? Let's Make It Intelligent."**
- Description: "Whether you need an AI-powered solution, a smarter workflow, or a custom digital system, I'd love to hear about your project."
- Layout: left column = headline + description + contact methods (email as `mailto:` link, LinkedIn, GitHub, other socials from config, hidden if empty); right column = form card.
- **Form fields:** Name (required), Email (required, valid format), Project Type (required select — options from services + "Something else"), Budget Range (optional select: "Not sure yet", "Under $500", "$500 – $2,000", "$2,000 – $5,000", "$5,000+" — editable in config), Message (required, min 20 chars, max 2000), plus a hidden **honeypot** field for spam.
- **Validation:** client-side on blur and on submit with inline error messages linked via `aria-describedby`, `aria-invalid`, error summary focus on failed submit. Reuse the same validation in the API route (server-side re-validation is mandatory). Sanitize/trim inputs.
- **Submit logic (important, implement exactly):**
  1. `POST /api/contact` with JSON.
  2. In `app/api/contact/route.ts`, if the env vars for a real provider are configured (use **Resend**: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`), send the email and return `{ ok: true }`.
  3. If env vars are **missing**, return `{ ok: false, code: "NOT_CONFIGURED" }` (HTTP 501). The client then shows a friendly message and a **mailto fallback**: build `mailto:${site.email}?subject=...&body=...` with the form content (URL-encoded) and offer a button "Open in my email app" (also auto-open is NOT allowed; user must click).
  4. Never pretend a message was sent when it wasn't. Never expose secrets to the client.
  5. Basic rate limiting (in-memory per IP, e.g. 5 requests / 10 minutes) and honeypot rejection.
- **States:** idle → submitting (button shows spinner, disabled) → success (animated check, "Thanks, Hasan will get back to you soon." — wording configurable) / error (clear message + retry) / not-configured (mailto fallback). Announce status with `aria-live="polite"`.
- Button label: **"Send Message"** with a subtle arrow micro-interaction.
- Create `.env.example` with the three variables and comments; do not commit real keys.

### 5.11 Footer (`Footer.tsx`)
- Big AEVORA wordmark, line **"Built with curiosity. Powered by intelligence."**
- Nav links (same anchors), social links (hidden if empty), copyright `© {new Date().getFullYear()} AEVORA. All rights reserved.` (compute year at render time, no hard-coded year).
- **Back-to-top:** a circular button (appears after scrolling ~600px, or always in footer) that smooth-scrolls to top; `aria-label="Back to top"`; keyboard accessible.
- Optional: oversized low-contrast "AEVORA" watermark text at the bottom for editorial feel (ensure no overflow on mobile).

---

## 6. RESPONSIVE REQUIREMENTS

Design mobile-first, then enhance. Verify at **320, 360, 390, 768, 1024, 1280, 1440, 1920 px**.

- Typography uses `clamp()`; headings never overflow or break awkwardly.
- Hero: re-composed for mobile (not just scaled) — visual smaller, CTAs full-width stacked or side-by-side if they fit, min touch target 44×44px.
- Bento/cards stack to 1 column on mobile; process becomes vertical; services rows stack.
- No horizontal scrolling anywhere. Images/SVGs have `max-width: 100%`.
- Use `svh/dvh` units for the hero to avoid mobile browser-bar jump.

---

## 7. SEO, METADATA, ACCESSIBILITY, PERFORMANCE

**SEO**
- In `layout.tsx` use the Metadata API: title (default + template), description, `metadataBase` from `site.url`, canonical, Open Graph (title, description, type `website`, image), Twitter card `summary_large_image`, `themeColor` for light/dark.
- Add JSON-LD `Person` schema (name, jobTitle, url, sameAs from non-empty socials only). Do not include unverifiable data.
- Create `sitemap.ts`, `robots.ts`, favicon (`icon.svg`: a minimal AEVORA "A" mark or orb), Apple touch icon, and an OG image (generated via `opengraph-image.tsx` using the brand look).

**Accessibility (WCAG 2.2 AA target)**
- Semantic landmarks: `header`, `nav` (with `aria-label`), `main`, `section` (each with `aria-labelledby` pointing to its H2), `footer`. Exactly one `h1`; headings in order.
- All decorative SVGs `aria-hidden="true"`; meaningful images have descriptive `alt`.
- Contrast ≥ 4.5:1 for text (verify muted gray on both themes).
- Full keyboard operability, visible focus, Escape closes menu/modal, focus returns to trigger.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`.

**Performance**
- Use `next/font` (no layout shift), `next/image` with `sizes`, lazy-load below-the-fold visuals, keep Client Components small, dynamic-import heavy interactive pieces (modal) if needed.
- Prefer SVG/CSS visuals (zero image weight). No unused dependencies. Target Lighthouse ≥ 95 (Performance, Accessibility, Best Practices, SEO).

---

## 8. CODE QUALITY STANDARDS

- Strict TypeScript, no `any`. Props typed. Data files fully typed.
- Components small, single-responsibility, named exports consistent; PascalCase components, camelCase functions, kebab-case or PascalCase files — pick one and stay consistent.
- Reusable primitives (`Button`, `Reveal`, `SectionHeading`, `Tag`, `Container`) used everywhere; no copy-pasted markup.
- No inline magic strings for content — content lives in `data/`.
- Comment only non-obvious logic and every `TODO: replace` placeholder.
- ESLint + TypeScript must pass with zero errors and zero warnings. No `console.log` left behind. No console errors/hydration warnings in the browser.
- Use `cn()` utility (`clsx` + `tailwind-merge`) for class merging.

---

## 9. EXECUTION PLAN — FOLLOW IN ORDER

**Phase 1 — Inspect:** read workspace, list findings, decide scaffold vs. extend.
**Phase 2 — Foundation:** install minimal deps, configure Tailwind tokens, fonts, `globals.css`, theme provider, `utils`, base `layout.tsx`.
**Phase 3 — Data layer:** create all files in `src/data/` with typed content and obvious placeholders.
**Phase 4 — UI primitives:** `Container`, `Button`, `Reveal`, `SectionHeading`, `Tag`, hooks.
**Phase 5 — Layout components:** `Navbar`, `MobileMenu`, `ThemeToggle`, `Footer`, `BackToTop`.
**Phase 6 — Hero:** build `HeroOrb` visual + `Hero`; verify on mobile and desktop before moving on.
**Phase 7 — Content sections:** Strip, About, Expertise, Projects (+ modal), Services, Toolkit, Process.
**Phase 8 — Contact:** form, validation, API route, fallback flow, `.env.example`.
**Phase 9 — SEO/meta:** metadata, JSON-LD, sitemap, robots, favicon, OG image.
**Phase 10 — Polish:** spacing rhythm, light/dark alternation, hover states, focus states, reduced-motion pass.
**Phase 11 — Verify:** run `npm run lint`, `npx tsc --noEmit`, `npm run build`, then `npm run dev`; fix every error. Click-test every nav link, CTA, form state, mobile menu, modal, theme toggle, back-to-top. Check for horizontal overflow and console errors.
**Phase 12 — Report & README:** write `README.md` (run, customize, deploy) and give the final report (§10).

If any check fails, **fix it and re-run** until clean. Do not hand over a broken build.

---

## 10. FINAL REPORT (end your last message with exactly these sections)

1. **What I built** — short summary of the site and notable design/interaction decisions.
2. **Files created / modified** — grouped list with one-line purpose each.
3. **How to run** — exact commands (`npm install`, `npm run dev`, `npm run build`, `npm start`) and the local URL.
4. **What Hasan must customize** — checklist: `src/data/site.ts` (email, domain, LinkedIn, GitHub, other socials, profile image, availability text, About extra text), `src/data/projects.ts` (replace the 5 example concepts with real projects, set `isExample:false`, add links/images), toolkit list accuracy, contact budget options, OG image/favicon tweaks, `site.url` for SEO.
5. **External configuration still required** — Resend (or other provider) keys in `.env.local`: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`; verified sending domain; note that until configured the form uses the mailto fallback. Mention optional deployment (Vercel) env setup.
6. **Verification results** — lint, type-check, and build outcomes; responsive and accessibility checks performed; any known limitations.

---

## 11. QUALITY BAR (self-review before finishing)

Ask yourself and fix anything that fails:
- Does the first screen feel premium, calm, and memorable within 3 seconds?
- Is there generous whitespace and a clear type hierarchy in every section?
- Are sections visually varied, not a repetitive card stack?
- Is accent color used sparingly and consistently?
- Does it look equally polished on a 360px phone and a 1920px monitor, in light and dark?
- Is there **zero** fabricated information?
- Does every button, link, and form state work and communicate clearly?
- Would this brand still look credible and scalable for the next 10 years?

# AEVORA — Backend Build Instructions (for Copilot Agent)

> **Use together with** `AEVORA_COPILOT_INSTRUCTIONS.md`. That file defines the frontend; this file defines everything the server side must do.
> Attach both files in Copilot Agent mode and send: *"Implement every backend requirement in AEVORA_BACKEND_INSTRUCTIONS.md and wire it to the existing frontend. Do not stop until the verification checklist passes."*

---

## 0. SCOPE & PHILOSOPHY

AEVORA is a **personal portfolio**, so the backend must stay **small, secure, and honest**. Do NOT add a database, user accounts, an admin panel, or any service that isn't listed here. Everything runs inside **Next.js App Router Route Handlers** (no separate Express server) so it deploys to Vercel with zero extra infrastructure.

**Backend responsibilities (complete list)**

1. Contact form API (`POST /api/contact`) with validation, spam protection, rate limiting, and real email delivery via Resend.
2. Graceful "not configured" mode (mailto fallback) when email credentials are missing.
3. Environment variable validation and typed config.
4. Security headers, input sanitization, and abuse protection.
5. Health check endpoint.
6. SEO endpoints (sitemap, robots, OG image) — already in the frontend file; confirm they work.
7. Error handling, logging, and testing.

**Hard rules**

- Never fake success. If an email was not actually sent, never return `ok: true`.
- Never expose secrets or stack traces to the client.
- Never trust client input. Re-validate everything on the server.
- Never log full message bodies or full email addresses (privacy). Log only metadata.
- No `any` types. Strict TypeScript.
- Every file you create must be listed in the final report.

---

## 1. FILES TO CREATE

```
src/
  app/
    api/
      contact/route.ts        # main contact endpoint
      health/route.ts         # health check
  lib/
    env.ts                    # typed + validated environment config
    validation.ts             # shared schema (used by client AND server)
    rate-limit.ts             # rate limiter abstraction
    email.ts                  # Resend sending logic
    email-templates.ts        # HTML + text email templates
    sanitize.ts               # input cleaning helpers
    api-response.ts           # standard JSON response helpers
    logger.ts                 # minimal safe logger
  middleware.ts               # (optional) security headers / basic bot filtering
.env.example
tests/ (or src/__tests__/)
  validation.test.ts
  contact-route.test.ts
```

If the existing project uses a different folder layout, adapt but keep the same separation of concerns.

---

## 2. DEPENDENCIES (minimal)

Install only if not already present:

- `zod` — schema validation (shared by client and server)
- `resend` — email delivery
- `@upstash/ratelimit` and `@upstash/redis` — **optional**, only used when Upstash env vars are present
- Testing (dev): `vitest` (+ `@vitejs/plugin-react` only if component tests are added)

Do not add any other backend libraries. Do not add an ORM, auth library, or CMS.

---

## 3. ENVIRONMENT VARIABLES (`lib/env.ts` + `.env.example`)

### 3.1 Variables

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | For real email | Resend API key (server only) |
| `CONTACT_TO_EMAIL` | For real email | Where Hasan receives messages |
| `CONTACT_FROM_EMAIL` | For real email | Verified sender, e.g. `AEVORA <hello@yourdomain.com>` |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical site URL (used for SEO + CORS/origin check) |
| `UPSTASH_REDIS_REST_URL` | Optional | Distributed rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Distributed rate limiting |
| `CONTACT_AUTOREPLY` | Optional (`true`/`false`) | Send confirmation email to the sender |

### 3.2 `lib/env.ts` behavior

- Parse `process.env` with Zod once, export a typed object.
- Export a helper `isEmailConfigured(): boolean` → true only if `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` are all non-empty and valid emails.
- Export `isUpstashConfigured(): boolean`.
- **Never** throw at import time for missing optional variables (the site must build and run without them). Missing email variables = "not configured" mode, not a crash.
- Server-only secrets must never be prefixed with `NEXT_PUBLIC_`. Add `import "server-only"` at the top of server-only modules (`env.ts`, `email.ts`).

### 3.3 `.env.example`

Create with comments for every variable, no real values:

```
# --- Email (Resend) ---
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=AEVORA <hello@your-domain.com>

# --- Site ---
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# --- Optional: distributed rate limiting (Upstash) ---
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# --- Optional ---
CONTACT_AUTOREPLY=false
```

Also confirm `.env*.local` and `.env` are in `.gitignore`.

---

## 4. SHARED VALIDATION (`lib/validation.ts`)

Export one Zod schema used by BOTH the client form and the API route.

```ts
contactSchema = z.object({
  name:        string, trim, min 2, max 80
  email:       string, trim, lowercase, valid email, max 120
  projectType: string, trim, one of the allowed project types (from data/services + "Something else")
  budget:      string, trim, optional, one of the allowed budget options or empty
  message:     string, trim, min 20, max 2000
  website:     string, optional   // HONEYPOT field — must be empty
})
```

Rules:
- Export `ContactInput` type via `z.infer`.
- Allowed `projectType` and `budget` values come from the same data files the frontend dropdowns use, so they can never drift apart.
- Return human-friendly error messages (e.g. "Please enter a valid email address.", "Message should be at least 20 characters.").
- Provide a helper `formatZodErrors()` that returns `{ [field]: string }` for the frontend to show inline.

---

## 5. SANITIZATION (`lib/sanitize.ts`)

- Trim and collapse excessive whitespace in single-line fields.
- Strip control characters and null bytes from all fields.
- Remove CR/LF from `name`, `email`, `projectType`, and anything that could end up in an email header or subject (**prevents email header injection**).
- Do not allow HTML in the message: escape `& < > " '` before putting any user text into an HTML email template.
- Keep newlines in `message` for the plain-text version and convert to `<br>` safely in the HTML version.

---

## 6. RATE LIMITING (`lib/rate-limit.ts`)

Implement a small abstraction: `rateLimit(identifier: string): Promise<{ success: boolean; retryAfterSeconds: number }>`.

- **If Upstash is configured:** use `@upstash/ratelimit` with a sliding window (e.g. 5 requests per 10 minutes per IP). This works on serverless.
- **Else (fallback):** in-memory `Map` with timestamps, same limits, with periodic cleanup to avoid memory growth. Add a code comment explaining that in-memory limiting is per-instance and best-effort on serverless.
- Identify the client by IP from `x-forwarded-for` (first value) → `x-real-ip` → `"unknown"`. Hash the IP (SHA-256 + a static salt) before using it as a key or logging it.
- Add a second, stricter limiter per email address (e.g. 3 per hour) to stop repeated spam to Hasan from rotating IPs.
- On limit exceeded: return HTTP **429** with a `Retry-After` header and a friendly message.

---

## 7. EMAIL SENDING (`lib/email.ts` + `lib/email-templates.ts`)

### 7.1 Notification email to Hasan
- Provider: **Resend**.
- `from`: `CONTACT_FROM_EMAIL`. `to`: `CONTACT_TO_EMAIL`. `replyTo`: the sender's email (so Hasan can reply directly).
- Subject: `New AEVORA inquiry — {projectType} from {name}` (sanitized, max ~100 chars, no line breaks).
- Include both **HTML** and **plain-text** bodies.
- HTML template: clean, minimal, brand-consistent (off-white background, near-black text, small AEVORA wordmark, a table with Name / Email / Project Type / Budget / Message / Received time in UTC). Inline CSS only, max width 600px, all user text HTML-escaped.
- Add a `tags` or headers field (if supported) like `category: contact-form`.

### 7.2 Optional auto-reply to the sender
- Only if `CONTACT_AUTOREPLY === "true"`.
- Short, human, honest: thanks them, confirms the message was received, says Hasan will reply personally. **No promises about response time unless Hasan configures it, and no fake signatures or fabricated details.**
- Failure of the auto-reply must **never** fail the main request (log and continue).

### 7.3 Error handling
- Wrap the Resend call in `try/catch`. Treat a Resend error response (`{ error }`) as a failure.
- Return a result object like `{ ok: true } | { ok: false, reason: "provider_error" | "not_configured" }`.
- Add a timeout (e.g. 10 seconds via `AbortController` or `Promise.race`).

---

## 8. THE CONTACT ENDPOINT (`app/api/contact/route.ts`)

Export `POST` (and a `GET`/other methods handler returning 405). Set `export const runtime = "nodejs"` and `export const dynamic = "force-dynamic"`.

### 8.1 Request pipeline — execute in this exact order

1. **Method/Content-Type check:** only `POST` with `application/json`, otherwise 415/405.
2. **Origin check:** if an `Origin` header is present, it must match `NEXT_PUBLIC_SITE_URL` (or localhost in development). Otherwise 403. (Basic CSRF/abuse reduction.)
3. **Body size limit:** reject payloads larger than ~10 KB (read text, check length, then parse JSON; invalid JSON → 400).
4. **Honeypot:** if `website` field is non-empty → return a **fake-success 200** (`{ ok: true }`) without sending anything, so bots don't learn they were caught. Log a `honeypot_triggered` metadata event.
5. **Rate limit:** per IP hash and per email. Exceeded → 429.
6. **Validate** with `contactSchema.safeParse`. Invalid → 422 with `{ ok: false, code: "VALIDATION_ERROR", errors: { field: message } }`.
7. **Sanitize** validated data.
8. **Configuration check:** if `!isEmailConfigured()` → HTTP **501** `{ ok: false, code: "NOT_CONFIGURED", message: "Direct sending isn't set up yet. Please use the email fallback." }`. (The frontend then shows the mailto button.)
9. **Send** notification email (and optional auto-reply).
10. **Respond:** success → 200 `{ ok: true }`. Provider failure → 502 `{ ok: false, code: "SEND_FAILED", message: "Something went wrong sending your message. Please try again or email directly." }`. Any unexpected exception → 500 `{ ok: false, code: "INTERNAL_ERROR", message: ... }` (generic).

### 8.2 Standard response shape (`lib/api-response.ts`)

```ts
type ApiSuccess = { ok: true };
type ApiError = {
  ok: false;
  code: "VALIDATION_ERROR" | "RATE_LIMITED" | "NOT_CONFIGURED"
      | "SEND_FAILED" | "BAD_REQUEST" | "FORBIDDEN" | "INTERNAL_ERROR";
  message: string;
  errors?: Record<string, string>;
};
```

- Provide helpers `jsonOk()` and `jsonError(code, message, status, extra?)`.
- Add `Cache-Control: no-store` to every API response.
- Never include raw error objects or stack traces in responses.

### 8.3 Frontend integration (verify, don't just assume)

- The contact form must call this endpoint and handle **every** response code: 200 (success UI), 422 (map `errors` to inline field errors), 429 (friendly "try again in X minutes" using `Retry-After`), 501 (mailto fallback UI), 502/500/network error (error UI with retry + mailto fallback link).
- Disable the submit button while pending and prevent double submission.
- Add a client-side timeout (e.g. 15s) with a helpful message.

---

## 9. HEALTH CHECK (`app/api/health/route.ts`)

- `GET /api/health` returns `{ status: "ok", time: ISOString, emailConfigured: boolean }`.
- **Never** reveal which variables are set or their values — only the boolean.
- `Cache-Control: no-store`.

---

## 10. SECURITY HEADERS (`next.config` and/or `middleware.ts`)

Add globally via `headers()` in `next.config`:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`)
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (production only)
- A reasonable **Content-Security-Policy**: `default-src 'self'`; allow `'unsafe-inline'` for styles if required by the framework; allow Next.js inline scripts via nonce or the minimum necessary; `img-src 'self' data: blob:`; `connect-src 'self'`; `frame-ancestors 'none'`. Test that the site, theme script, fonts, and animations still work after adding CSP. If CSP breaks the theme-flash script, use a nonce or move it appropriately — do not weaken CSP carelessly.

Also: set `poweredByHeader: false`, and make sure `/api/*` is never indexed (robots disallow `/api/`).

---

## 11. LOGGING (`lib/logger.ts`)

- Tiny wrapper around `console` with levels (`info`, `warn`, `error`) and structured JSON output.
- Allowed in logs: event name, status code, hashed IP, timestamp, project type, provider error code.
- **Forbidden in logs:** message body, full email address, API keys, raw IP.
- Only log in server code. No `console.log` left in client code.

---

## 12. ERROR HANDLING & RELIABILITY

- Top-level `try/catch` in the route handler; catch-all returns generic 500.
- Provider and network failures are distinguishable internally (logged) but generic externally.
- Guard against double-submits by idempotency hint: the client may send an `X-Request-Id` header; the server logs it (no dedupe storage required).
- Next.js `error.tsx`, `not-found.tsx` (branded 404 page with a link back home), and `global-error.tsx` should exist and match the AEVORA design.

---

## 13. TESTING

Using Vitest:

**`validation.test.ts`**
- Accepts a valid payload.
- Rejects short name, invalid email, short message, too-long message, unknown project type.
- Honeypot field accepted by schema but handled in the route.

**`contact-route.test.ts`** (mock `resend`, `rate-limit`, and env)
- 200 on valid request when configured and Resend succeeds.
- 422 on invalid payload with field errors.
- 200 fake-success on honeypot, and Resend is NOT called.
- 429 when rate limited, includes `Retry-After`.
- 501 `NOT_CONFIGURED` when env vars are missing.
- 502 when Resend returns an error.
- 415/400 on wrong content type / invalid JSON.
- Header-injection attempt (`name = "A\r\nBcc: x@y.com"`) results in sanitized subject with no line breaks.

Add `"test": "vitest run"` to `package.json` scripts and make sure it passes.

---

## 14. MANUAL VERIFICATION CHECKLIST (run and report results)

Run each and report pass/fail:

1. `npm run lint`, `npx tsc --noEmit`, `npm run test`, `npm run build` → all pass.
2. Start dev server **without** env vars → submit form → receive 501 → mailto fallback UI appears and opens a correctly encoded `mailto:` link.
3. Submit invalid data → inline validation messages appear (client) and a direct API call returns 422 (server).
4. Submit with honeypot filled (via direct API call) → 200 but no email sent.
5. Spam the endpoint 6+ times quickly → 429 with `Retry-After`.
6. With valid `.env.local` (if Hasan has a Resend key) → email arrives, `Reply-To` = sender, HTML renders cleanly, plain-text version exists.
7. `GET /api/contact` → 405. `GET /api/health` → 200 JSON.
8. Response headers contain the security headers from §10; site still renders correctly (no CSP errors in browser console).
9. Confirm no secret is present in the client bundle (search the `.next` client output for the key names/values).
10. Confirm `robots.txt` blocks `/api/` and `sitemap.xml` loads.

---

## 15. DEPLOYMENT NOTES (document in README.md)

- **Vercel (recommended):** import repo, add env vars in Project Settings → Environment Variables, redeploy.
- **Resend setup:** create account → verify sending domain (add DNS records: SPF, DKIM) → create API key → set `CONTACT_FROM_EMAIL` using the verified domain. Mention that Resend's test sender works only for limited testing.
- **Upstash (optional):** create a Redis database → copy REST URL and token into env vars.
- After deploy: send a real test message, check spam folder, and confirm `Reply-To` works.

---

## 16. FINAL REPORT (end your last message with)

1. **Backend features implemented** (bullet list mapping to sections above).
2. **Files created/modified** (backend only).
3. **Environment variables** needed, with which are required vs optional.
4. **How to test locally** (with and without email configured).
5. **Verification results** for every item in §14.
6. **Known limitations** (e.g. in-memory rate limiting is per-instance when Upstash isn't configured; Resend domain verification is required for production sending).
7. **Anything Hasan must do manually** (create Resend key, verify domain, set env vars on host).