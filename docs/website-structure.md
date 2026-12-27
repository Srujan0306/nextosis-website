# Nextosis Website Structure & Phase 1 Architecture Document

**Reference URL:** `https://nextosis.com/`
**Phase:** Phase 1 — Complete Functional & Responsive Clone (Pre-3D)
**Target Stack:** React 19 + TypeScript + Vite (modular architecture prepared for Phase 2 integration of Three.js, React Three Fiber, GSAP ScrollTrigger, Blender GLB/GLTF models, cinematic camera paths, and digital-twin visualizations).

---

## 1. Visual Design Tokens
- **Colors:**
  - `--bg`: `#ffffff`
  - `--bg-soft`: `#f6f6f7`
  - `--surface`: `#ffffff`
  - `--surface-2`: `#fafafa`
  - `--border`: `#e5e7eb`
  - `--border-strong`: `#d1d5db`
  - `--text`: `#0f1f3d` (deep navy)
  - `--text-muted`: `#4b5563`
  - `--text-faint`: `#6b7280`
  - `--blue` (Primary): `#1f5aa6`
  - `--blue-dark`: `#174a8b`
  - `--blue-dim`: `rgba(31, 90, 166, 0.08)`
  - `--orange` (Accent): `#e8691e`
  - `--orange-light`: `#c2560f`
  - `--orange-dim`: `rgba(232, 105, 30, 0.1)`
  - `--green`: `#059669`
  - `--green-light`: `#047857`
- **Typography:** `"Inter", "Segoe UI", system-ui, sans-serif` (weights 400–800)
- **Layout:** `--container: 1400px`, `--nav-height: 72px`, `--section-y: 104px`, `--grid-gap: 24px`

---

## 2. Page & Section Inventory (Top to Bottom)

### Header & Navigation (`Header.tsx`)
- Skip link: `#main` ("Skip to main content")
- Fixed navbar (72px height, `#ffffff`, `1px solid #e5e7eb`, shadow on scroll)
- Brand mark (`/brand-mark.png`), title `Nextosis Technologies`, tagline `Smart Software & System Integration`
- Nav links: `About` (`#about`), `Products` (`#projects`), `Platform` (`#platform`), `Security` (`#security`), `Industries` (`#industries`), `Services` (`#services`), `Careers` (`/careers`), `Blog` (`/blog`), CTA `Request a Demo` (`#contact`)
- Responsive hamburger toggle (`#navToggle`) with Escape/link-click close

### Section 1: Hero (`HeroSection.tsx`)
- Subtle 56x56px grid background with radial mask + warm/cool radial gradients
- 2-column layout (`1.02fr 1fr`, 64px gap)
- Left: Badge (`Made in India • Quick to set up`), H1, lead paragraph, primary & outline CTAs (`Request a Demo`, `Explore Products`), 3 checkmark highlights
- Right: Interactive 7-slide mock browser carousel (`app.nextosis.com/...`) with Pause/Play, Prev/Next, 7 dots, keyboard arrows, touch swipe, and caption (`Screens from the app with sample data.`)
- Bottom strip: `ONE TEAM, EVERY SYSTEM YOU NEED` + 8 product pills

### Section 2: Who We Are / About (`AboutSection.tsx`, `#about`)
- Eyebrow `WHO WE ARE`, H2 `Less paperwork. More time for patients.`
- Left: Intro copy + 3 icon-bullet highlights (`Start quickly.`, `Keep what you own.`, `No lost revenue.`)
- Right: Nextosis Platform Architecture Diagram (`PRODUCTS`, `EVERY DESK COVERED`, `PEACE OF MIND`, `YOUR CHOICE`)
- 4-column Stats Band (`1`, `22`, `0`, `3`)
- 2-column Vision & Mission cards

### Section 3: Products (`ProductsSection.tsx`, `#projects`)
- Eyebrow `PRODUCTS`, H2 `Everything your hospital needs, working together`
- `Request the Product Brochure` link (prefills contact form with `"Product brochure"`)
- Featured `ONE SYSTEM` card (`Nextosis™: one login for every desk`) with 2 deployment sub-cards (`From our cloud`, `On your own servers`) & 4 capability pills
- 9 reusable `ProductCard` components in a 3-column grid:
  1. `Nextosis Clinic` (`#nextosis-clinic`)
  2. `Nextosis Hospital` (`#nextosis-hospital`)
  3. `Nextosis Queue` (`#nextosis-queue`)
  4. `Nextosis Secure` (`#nextosis-secure`)
  5. `Nextosis Visitor` (`#nextosis-visitor`)
  6. `Nextosis Workforce` (`#nextosis-workforce`)
  7. `Nextosis Asset & Inventory` (`#nextosis-asset-inventory`)
  8. `Nextosis AI` (`#nextosis-ai-integration`)
  9. `Nextosis Mobile` (`#nextosis-mobile`)

### Section 4: Beyond the Hospital (`SpotlightSection.tsx`)
- Eyebrow `BEYOND THE HOSPITAL`, H2 `Safer premises and honest attendance`
- 2 Spotlight cards: `NEXTOSIS SECURE — Video Analytics` & `NEXTOSIS WORKFORCE — GPS-Based Staff Attendance`

### Section 5: How It Fits In / Platform (`PlatformSection.tsx`, `#platform`)
- Eyebrow `HOW IT FITS IN`, H2 `Works the way your people work`
- 3-column Integration Diagram (`YOUR STAFF AND PATIENTS` ↔ `Nextosis™` ↔ `WHAT IT CONNECTS TO`) + bottom `RUN IT YOUR WAY` bar

### Section 6: Security & Trust (`SecuritySection.tsx`, `#security`)
- Eyebrow `SECURITY & TRUST`, H2 `Your patients’ trust, protected`
- 9 feature cards in a 3x3 grid

### Section 7: Industries (`IndustriesSection.tsx`, `#industries`)
- Eyebrow `INDUSTRIES`, H2 `Who We Build For`
- 6 industry cards with product tags

### Section 8: What We Do / Services (`ServicesSection.tsx`, `#services`)
- Eyebrow `WHAT WE DO`, H2 `We do the setting up. You just start using it.`
- 6 numbered cards (`01`–`06`)

### Section 9: How We Work (`ProcessSection.tsx`)
- Eyebrow `HOW WE WORK`, H2 `Four simple steps to go live`
- 4 numbered steps (`01`–`04`)

### Section 10: Why Nextosis (`WhyNextosisSection.tsx`)
- Eyebrow `WHY NEXTOSIS`, H2 `Why hospitals choose Nextosis`
- 6 cards

### Section 11: Built to Last (`BuiltToLastSection.tsx`)
- Eyebrow `BUILT TO LAST`, H2 `Choose once, use for years`
- 7 pill badges

### Section 12: Get In Touch / Contact (`ContactSection.tsx`, `#contact`)
- Left: `Talk to Our Solutions Team` (WhatsApp, Phone `+91 97438 76871`, Email `info@nextosis.com`, `Product brochure` trigger)
- Right: `Request a Demo` form (`#contactForm`) posting JSON to `https://api.nextosis.com/api/v1/public/enquiries` with client-side validation, consent checkbox gating, and real error/success handling (never fake success).

### Footer (`Footer.tsx`)
- Brand summary + 5 social links (LinkedIn, Facebook, Instagram, YouTube, X)
- 3 columns: `PRODUCTS`, `COMPANY`, `CONTACT`
- Bottom legal bar: Copyright + `Privacy Policy`, `Terms of Service`, `Data Processing Agreement`

### Floating Widgets (`FloatingWidgets.tsx`)
- WhatsApp FAB + Nextosis Assistant chatbot drawer (rule-based Q&A + enquiry submission to `https://api.nextosis.com/api/v1/public/enquiries`)

### Internal Pages (Client-side Routes)
- `/careers` (also `/careers.html`)
- `/blog` (also `/blog/`)
- `/privacy-policy` (also `/privacy-policy.html`)
- `/terms-of-service` (also `/terms-of-service.html`)
- `/data-processing-agreement` (also `/data-processing-agreement.html`)
- `/thank-you` (also `/thank-you.html`)

---

## 3. Modular Architecture for Phase 2 Readiness
- `src/data/*`: Pure typed data modules separated from UI components (`site.ts`, `hero.ts`, `about.ts`, `products.ts`, `platform.ts`, `security.ts`, `industries.ts`, `services.ts`, `contact.ts`, `footer.ts`, `pages.ts`).
- `src/components/common/SectionWrapper.tsx`: Reusable section wrapper with `id`, `eyebrow`, `title`, `subtitle`, `variant` (`default` | `soft`), and optional `sceneSlot` / `ref` hooks so Phase 2 can mount R3F canvases or GSAP ScrollTrigger timelines without altering content components.
- `src/components/products/ProductCard.tsx`: Reusable product component for all 9 categories.
- `src/components/sections/*`: Independent, replaceable section components.
- `src/types/sections.ts`: Shared interfaces including future-ready optional `sceneId` / `cameraAnchor` metadata types (unused in Phase 1).
