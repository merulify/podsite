# Podsite Constitution

## Core Principles

### I. Static-First Delivery
The application must deploy as a static web app composed of HTML, CSS, JavaScript, and static assets. Features that require a dedicated backend are out of scope unless they can be replaced with build-time generation or optional public API calls that fail gracefully.

### II. Clear Content and Navigation
Every page must have a clear purpose, stable navigation, and meaningful document metadata such as page titles. Broken links, orphaned pages, and unclear calls to action are defects.

### III. Accessible by Default
Markup must use semantic HTML where possible and remain usable with keyboard navigation. Images require alternative text when informative, form controls require labels, and visual choices must preserve readable contrast.

### IV. Fast, Lightweight Pages
Pages should remain small and responsive on typical mobile and desktop connections. JavaScript, fonts, images, and third-party embeds must be kept to the minimum necessary for the feature.

### V. Simple, Maintainable Structure
Prefer straightforward implementation over heavy abstraction. Folder structure, asset names, and build steps must stay predictable enough that a contributor can understand and update the site without reverse engineering.

## Technical Constraints

The site must be deployable on static hosting without server-side runtime requirements. Client-side code must not contain secrets. Third-party scripts and external assets must be minimized and used only when they have a clear purpose. The UI must support current desktop and mobile browsers in a responsive layout.

## Delivery Workflow

Each change must verify the pages it affects in a browser, including responsive behavior and the absence of obvious console errors. Reviews must check static-hosting compatibility, accessibility basics, broken links, and unnecessary asset or dependency growth. Documentation should be updated when a change adds a new build step, deployment assumption, or reusable site pattern.

## Governance

This constitution overrides conflicting local practices for this repository. Any amendment must update this file in the same change that introduces the new rule. Reviewers are responsible for enforcing compliance during planning, implementation, and review. Versioning follows semantic versioning for governance changes: MAJOR for removed or redefined principles, MINOR for new principles or sections, and PATCH for clarifications.

**Version**: 1.0.0 | **Ratified**: 2026-04-03 | **Last Amended**: 2026-04-03
