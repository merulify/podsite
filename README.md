# Signal & Noise

A modern podcast website built with Next.js 16 App Router and static export. Features a landing page with the featured episode, a full episode catalogue, an about page, and an FAQ.

## Stack

- **Framework**: Next.js 16 (App Router, `output: 'export'`)
- **Language**: TypeScript 5.x
- **React**: 19
- **Styling**: Custom CSS design system (no Tailwind)
- **Testing**: Vitest (unit) + Playwright (E2E)

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm 10 or later

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Static export to `out/` |
| `npm start` | Serve the built `out/` directory |
| `npm run lint` | Run ESLint |
| `npm run test:unit` | Run Vitest unit tests |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm test` | Run all tests |

## Project Structure

```
app/                  Next.js App Router pages and layouts
  layout.tsx          Root layout (header + footer)
  page.tsx            Home / landing page
  episodes/page.tsx   Episode catalogue
  about/page.tsx      About the podcast
  faq/page.tsx        Frequently asked questions
  sitemap.ts          Auto-generated sitemap
  robots.ts           Robots.txt rules
  globals.css         Design system (CSS custom properties)
components/           Shared React components
  site-header.tsx     Responsive site header with mobile nav
  site-footer.tsx     Site footer
  page-hero.tsx       Reusable page hero section
  featured-episode.tsx Featured episode card (home page)
  episode-card.tsx    Episode list card
content/              Embedded TypeScript content modules
  episodes.ts         20 mocked podcast episodes
  about.ts            Podcast and host information
  faq.ts              FAQ items
lib/                  Utility modules
  content-types.ts    TypeScript interfaces
  content-utils.ts    Content helper functions and validators
public/
  images/             Static assets (SVG placeholders)
specs/                Speckit design artefacts (spec, plan, tasks)
tests/                Test files
```

## Content

All podcast data lives in `content/` as TypeScript modules. The episodes are mocked data for demonstration purposes — see the FAQ page for full disclosure.

To update content, edit the relevant file in `content/`:
- `content/episodes.ts` — add or edit episodes; mark one with `isFeatured: true`
- `content/about.ts` — podcast identity and host bio
- `content/faq.ts` — frequently asked questions

## Build & Deploy

The site produces a fully static export:

```bash
npm run build
```

The output is written to `out/`. Deploy it to any static host (GitHub Pages, Netlify, Vercel static, Cloudflare Pages, etc.) by serving the `out/` directory.

### Example: Netlify

Set publish directory to `out` and build command to `npm run build`.

### Example: GitHub Pages

Push the `out/` directory contents to the `gh-pages` branch, or use the official `actions/deploy-pages` GitHub Action.

## Testing

### Unit tests

```bash
npm run test:unit
```

Uses Vitest to test content utilities (validation, sorting, featured episode selection).

### End-to-end tests

```bash
npx playwright install --with-deps  # first time only
npm run test:e2e
```

Playwright tests cover landing page rendering, episode catalogue, about page, and FAQ page.
