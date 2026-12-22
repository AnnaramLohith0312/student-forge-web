# Student Forge Web Platform

Public web application for **Student Forge Technologies Pvt. Ltd.**, built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Tech Stack

| Layer | Technology | Version / Configuration |
| :--- | :--- | :--- |
| Framework | Next.js (App Router) | `^14.2.25` |
| UI Runtime | React / React DOM | `^18.3.1` |
| Language | TypeScript | `^5.7.3` (`strict: true`, `@/*` -> `./src/*`) |
| Styling | Tailwind CSS, PostCSS, Autoprefixer | `tailwindcss@^3.4.17`, `postcss@^8.4.49`, `autoprefixer@^10.4.20` |
| Typography | `next/font/google` | `Manrope`, `Instrument Serif`, `Inter` |
| Linting | ESLint (`eslint-config-next`) | `eslint@^8.57.1`, `eslint-config-next@^14.2.25` |
| Image Config | Next.js Config (`next.config.mjs`) | `images: { unoptimized: true }` |

## Repository Structure

```text
.
├── .eslintrc.json                                  # ESLint config (next/core-web-vitals)
├── .gitignore                                      # Git exclusions (deps, .next, env locals, reference exports)
├── next.config.mjs                                 # Next.js runtime config
├── package-lock.json                               # Locked dependency graph
├── package.json                                    # Package metadata and npm scripts
├── postcss.config.mjs                              # PostCSS plugins
├── tailwind.config.ts                              # Design-system tokens (colors, fonts, radii, spacing, motion)
├── tsconfig.json                                   # TypeScript compiler options
└── src/
    ├── app/                                        # App Router pages, root layout, and global CSS
    │   ├── globals.css                             # Tailwind entry, CSS variables, prefers-reduced-motion rules
    │   ├── layout.tsx                              # Root layout with Google fonts, SiteHeader, and SiteFooter
    │   ├── page.tsx                                # Landing page (/)
    │   ├── about/page.tsx                          # Company story, mission/vision, leadership, governance (/about)
    │   ├── build/page.tsx                          # Product development studio & commercial FAQs (/build)
    │   ├── business/page.tsx                       # Corporate & industry partnerships (/business)
    │   ├── careers/page.tsx                        # Internal company careers & role drawer (/careers)
    │   ├── contact/page.tsx                        # Enquiry workspace with Suspense boundary (/contact)
    │   ├── ecosystem/page.tsx                      # 9-pillar ecosystem matrix (/ecosystem)
    │   ├── events/page.tsx                         # Events, tracks, and documentary archive (/events)
    │   ├── institutions/page.tsx                   # Institutional collaborations & programs (/institutions)
    │   ├── startup/page.tsx                        # Startup & innovation support (/startup)
    │   ├── students/page.tsx                       # Student Technical Hub (/students)
    │   └── work/
    │       ├── page.tsx                            # Portfolio index (/work)
    │       └── case-study/page.tsx                 # Case study detail (/work/case-study)
    ├── components/                                 # Shared layout shell, UI primitives, and client widgets
    │   ├── layout/                                 # SiteHeader (with mobile drawer) and SiteFooter
    │   ├── ui/                                     # SectionContainer, StatusBadge, ReferenceImage
    │   ├── about/TeamDirectory.tsx                 # 5-tab team filter
    │   ├── build/BuildWorkflowSection.tsx          # 8-step workflow rail & FAQ accordion
    │   ├── business/CapabilityAccordion.tsx        # 01-06 corporate capability accordion
    │   ├── careers/CareersBoard.tsx                # Role filter & slide-over detail drawer
    │   ├── contact/ContactFormSection.tsx          # ?type= preselection, validation, state previewer
    │   ├── events/EventsExplorer.tsx               # Track switcher, gallery filter, Escape lightbox
    │   ├── home/                                   # HeroProofWorkbench, EcosystemSelector, JourneyStepper
    │   ├── institutions/ProgramDirectory.tsx       # 5-tab institutional program directory
    │   ├── startup/StartupStageStepper.tsx         # 4-stage founder stepper
    │   ├── students/StudentsProgramDirectory.tsx   # 5-filter student program directory
    │   └── work/WorkPortfolioGrid.tsx              # 5-category portfolio filter ledger
    ├── config/
    │   └── studentForge.ts                         # Navigation arrays, external URLs, identity, CMS metric keys
    └── data/                                       # Route-scoped typed content modules (*.ts)
```

## Routes & Domain Boundaries

### Application Routes

| Route | Purpose | Interactive Modules |
| :--- | :--- | :--- |
| `/` | Studio Workbench corporate landing page | 3-print hero proof-card switcher, 9-pillar selector, 7-stage journey stepper |
| `/about` | Story, mission/vision, philosophy, governance, team | 5-tab `TeamDirectory` (`role="tablist"`) |
| `/ecosystem` | Complete 9-pillar ecosystem breakdown | Quick-jump navigation to `#pillar-1` through `#pillar-9` |
| `/startup` | Pillar 03 founder & venture support | 4-stage stepper (`Ideate -> Build -> Scale -> Connect`) |
| `/institutions` | Pillar 04 college & institutional partnerships | 5-tab institutional program directory |
| `/business` | Pillar 05 corporate & talent engagement | 6-item expandable capability accordion |
| `/students` | Internal Student Technical Hub | 5-filter program & eligibility directory, artifacts, FAQs |
| `/events` | Pillar 07 events showcase & archive | 3-track switcher, gallery filters, Escape-closable lightbox modal |
| `/careers` | Internal employment at Student Forge | Team filters and Escape-closable role detail drawer |
| `/contact` | Multi-track enquiry workspace | `?type=` query preselection (8 categories + `privacy`/`terms`), validation |
| `/build` | Engineering & product development studio | 8-step workflow rail and 5-item commercial FAQ accordion |
| `/work` | Selected work & shipped product ledger | 5-category portfolio filter bar |
| `/work/case-study` | Detailed architectural case study view | 4-column metadata strip and structured narrative sections |

### Internal vs. External Platform Boundaries

All navigation and external platform links are managed centrally in `src/config/studentForge.ts`:

- `/startup` (internal track overview) vs. `https://startupforge.studentforge.in` (Startup Forge)
- `/careers` (internal company roles) vs. `https://careers.studentforge.in` (Careers Platform)
- `/students` (internal Student Technical Hub) vs. `https://platform.studentforge.in/` (Student Platform)
- `/events` (internal events showcase) vs. `https://events.studentforge.in/` (Events Portal)

## Architecture & Design System

- **Shell & Navigation (`src/app/layout.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`):** Sticky `76px` `#151515` header with an 8-item primary nav (`Home`, `About Us`, `Our Ecosystem`, `Our Initiatives`, `Startups ↗`, `Careers Platform ↗`, `Events & Activities`, `Contact Us`), `Join Student Forge` CTA (`/contact?type=student`), and an `Escape`-closable `390px` mobile drawer exposing secondary tracks. Paired with a 5-column dark footer.
- **Design Tokens (`tailwind.config.ts`, `src/app/globals.css`):** Warm Paper (`#F5F2EC`) and Primary Ink (`#151515`) alternating surfaces with Charcoal (`#202020`), Pure White (`#FFFFFF`), Forge Orange (`#E87535`), Violet (`#6554C0`), Steel Blue (`#426B9A`), `1px` hairlines (`#DDD8D0` / `#2E2E2E`), `0px–2px` border radii, and global `prefers-reduced-motion` handling.
- **Data Separation:** Runtime URLs, navigation contracts, and metric placeholder keys live in `src/config/studentForge.ts`, separate from route content modules under `src/data/`.

## Getting Started

### Prerequisites

- Node.js (v18.17+ recommended; verified on Node `v24.13.1` / npm `11.8.0`)
- Network access during build for `next/font/google` font downloads

### Scripts

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Typecheck
npx tsc --noEmit

# Run ESLint
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```

## Production Readiness Checklist

Before launching to production, complete the remaining verified placeholders in the codebase:

1. **Connect `/contact` Submission Endpoint:** `ContactFormSection.tsx` currently validates client-side and records a local prototype confirmation (`PROTOTYPE CONFIRMATION`) without calling a backend API.
2. **Replace External Reference Photography:** Replace external `lh3.googleusercontent.com` image URLs across `src/data/` and `src/components/` with verified local photography under `public/` and remove placeholder badges in `ReferenceImage.tsx`.
3. **Populate CMS Metrics & Social Links:** Replace the `8` bracketed metric keys under `STUDENT_FORGE_CONFIG.metrics` and update `STUDENT_FORGE_CONFIG.social` (`linkedin`, `instagram`, `x`) from `/contact?type=general` fallback routes to official external URLs.
4. **Confirm Bracketed Copy Slots:** Resolve remaining `[CONFIRM ...]`, `[VERIFIED ...]`, `[INSERT ...]`, and `[REAL ...]` placeholders across `src/data/*.ts` (corporate figures, campus/partner logos, mentor/team profiles, contact phone/street address, and commercial SLA notes).
5. **Provision External Subdomain DNS:** Ensure `startupforge.studentforge.in`, `careers.studentforge.in`, `platform.studentforge.in`, and `events.studentforge.in` resolve to live deployments before launch (or point `src/config/studentForge.ts` to staging URLs during demos).

