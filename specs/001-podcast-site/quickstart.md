# Quickstart: Modern Podcast Website

## Prerequisites

- Node.js 20 LTS or newer
- npm 10 or newer

## Initial Setup

1. Create the Next.js application at the repository root using the App Router and TypeScript.
2. Configure static export in `next.config.js` with `output: 'export'`.
3. Add shared route structure for `/`, `/episodes`, `/about`, and `/faq`.
4. Add local mocked content modules for episodes, FAQ entries, and About copy.

## Local Development

1. Install dependencies with `npm install`.
2. Start the development server with `npm run dev`.
3. Open `http://localhost:3000` and verify:
   - The homepage highlights exactly one featured episode.
   - The episodes page renders 20 mocked entries.
   - The About page explains the show purpose and creator context.
   - The FAQ page displays at least five questions and answers.
   - Navigation works between all four pages on desktop and mobile widths.

## Testing

1. Run unit tests with `npm run test:unit` to verify content invariants and helper behavior.
2. Run end-to-end tests with `npm run test:e2e` to verify routes, navigation, featured content, and responsive behavior.
3. Perform a manual browser pass to confirm keyboard navigation, contrast, and absence of obvious console errors.

## Production Build

1. Run `npm run build`.
2. Confirm the static export output is generated in `out/`.
3. Preview the static output on a local static file server before deployment.

## Deployment Expectations

- Deploy the `out/` directory to any static host.
- Ensure host routing serves exported HTML files correctly.
- If trailing slash behavior is enabled later, host configuration must match the generated path structure.