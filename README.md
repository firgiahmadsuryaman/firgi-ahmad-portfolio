# Firgi Ahmad Suryaman — Personal Portfolio

A responsive, static personal portfolio for **Firgi Ahmad Suryaman**, an Informatics student at **Universitas Teknokrat Indonesia**. The site presents a professional profile, areas of interest, an idea-to-product workflow, and four selected software projects.

## Visual direction

- Deep navy / charcoal background with electric-blue accents.
- Editorial portrait treatment using Firgi's selected profile image.
- Condensed display typography, Manrope body text, fine grain, and subtle blue lighting.
- Responsive desktop, tablet, and mobile layouts.
- Motion system: reveal-on-scroll, hero parallax, portrait float/light sweep, interactive comparison, project-dialog transitions, animated technology rail, and reading progress.
- The Motion toggle respects `prefers-reduced-motion` and persists the user's preference.
- The EN / ID switcher persists the selected language in `localStorage`.

## Run locally

```bash
npm install
npm run build
npm run dev
```

`npm run dev` serves the project starting at `http://localhost:4173`. If that port is already in use, the preview server automatically tries the next available port and prints the actual URL in PowerShell.

The static preview in `Asset/dist/app.js` is self-contained and works without npm dependencies. `npm run build` replaces it with the React 19 + Framer Motion 12 bundle compiled from `src/app.jsx` using esbuild.

To run only the dependency-free preview without installing packages:

```bash
node scripts/dev.mjs
```

## Profile and contact

- Name: Firgi Ahmad Suryaman
- Education: Informatics, Universitas Teknokrat Indonesia
- Interests: software engineering, backend and full-stack development, API and database design, product development, system design, data, and applied computer vision.
- Email: `firgiahmad752@gmail.com`
- Instagram: [@_firgiahmad](https://www.instagram.com/_firgiahmad?jplx=a2tuNHg5MTBndmR5&utm_source=qr)
- GitHub: [firgiahmadsuryaman](https://github.com/firgiahmadsuryaman)

The CV is intentionally not linked yet. Add the final CV PDF before enabling a download action.

## Featured projects

1. **MotoLedger** — an internal PWA for used-motorcycle business operations, covering inventory, purchase capital, operating expenses, cash movement, savings, business reporting, access roles, and analytics. [GitHub](https://github.com/firgiahmadsuryaman/motoledger-professional)
2. **WealthPilot** — a personal finance dashboard for transaction records, cash flow, investment tracking, financial targets, market monitoring, and CSV export. It distinguishes contributed principal from market value and profit/loss. [GitHub](https://github.com/firgiahmadsuryaman/wealthpilot-personal-finance-dashboard)
3. **Attendance UTI** — a web-based academic attendance prototype with Admin, Lecturer, and Student workflows, course schedules, QR/token sessions, guided face enrollment and verification, attendance reports, and PDF/Excel exports. Its blink/head-movement checks are basic liveness safeguards, not production-grade anti-spoofing; the prototype is not connected to the university's official academic system. [GitHub](https://github.com/firgiahmadsuryaman/smart-attendance-uti)
4. **WisataKu** — a Lampung tourism discovery experience with destination exploration, search and category filters, destination details, ratings/reviews, and analytics. Its documented technical ecosystem includes a NestJS/TypeScript REST API with Prisma/PostgreSQL, a Next.js admin CMS, and an Android app built with React Native Expo. The public source repository is named SaiBumi Explore. [GitHub source](https://github.com/firgiahmadsuryaman/SaiBumi-Explore)

Project screenshots were extracted from the uploaded project documentation ZIP and optimized to WebP for the portfolio. The Attendance UTI report screenshot containing student names / identifiers was intentionally excluded; only the login, admin overview, and program-management views are included.

Project descriptions and technology lists are maintained in `src/data/projects.json`. Project screenshots live in `Asset/img/projects/`.

## Idea-to-product section

The portfolio describes a five-stage workflow:

1. Discover the real problem and understand users.
2. Shape the product through user flows, requirements, and data models.
3. Engineer the system across interface, backend, integrations, and data.
4. Test real workflows and improve reliability, clarity, and performance.
5. Deliver, document, and iterate based on practical feedback.

## Build and verification

```bash
npm run check
npm run build
```

- `npm run check` verifies the site source, bilingual switcher, project data, and local image assets.
- `npm run build` creates the production bundle in `Asset/dist/`.

## Deployment

The project includes `vercel.json` for a static Vercel deployment. Import the GitHub repository, use the **Other** framework preset, keep the repository root as the Root Directory, and deploy. `index.html` and the complete `Asset/` directory are served directly; no database or runtime server is required. Google Fonts are loaded remotely, with local system fallbacks in CSS. For custom-domain steps, see [DEPLOY_TO_VERCEL.md](./DEPLOY_TO_VERCEL.md). For Git initialization and push commands, see [PUSH_TO_GITHUB.md](./PUSH_TO_GITHUB.md).

## Latest visual refinement — Idea / Product comparison

The “From Idea to Product” comparison panel now uses a structured discovery board on the left and a real MotoLedger dashboard screenshot on the right. Both visual groups are anchored to their respective halves of the slider, so the split handle no longer cuts through the center of either composition. The slider now moves both visual groups with the split: the wider side expands and recenters its card, while the narrower side contracts and fades back. A live percentage readout shows the current IDEA / PRODUCT balance. The motion respects Motion OFF and reduced-motion settings.
