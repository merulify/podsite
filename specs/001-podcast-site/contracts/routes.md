# Route Contract

## Purpose

Defines the required public routes and the user-visible contract each route must satisfy.

## Required Routes

| Route | Purpose | Required Content |
|-------|---------|------------------|
| `/` | Landing page | Podcast identity, one featured episode, clear link to episode catalog |
| `/episodes` | Episode library | Exactly 20 mocked episodes with consistent metadata |
| `/about` | Show information | Podcast purpose, intended audience, and host or creator context |
| `/faq` | Listener help | At least 5 structured FAQ items |

## Shared Navigation Contract

- Main navigation must expose links to all four required routes.
- Navigation must be available from every primary page.
- Visitors must be able to move from any primary page to any other primary page without dead ends.

## Metadata Contract

- Every primary route must provide a meaningful page title.
- Every primary route must provide descriptive metadata aligned with the page purpose.

## Responsive Contract

- All required routes must remain readable and navigable at standard mobile and desktop widths.
- No primary page may require horizontal scrolling to access core content.

## Static Export Contract

- All required routes must be compatible with Next.js static export.
- Route implementations must not depend on request-time data, server actions, cookies, or runtime rewrites.