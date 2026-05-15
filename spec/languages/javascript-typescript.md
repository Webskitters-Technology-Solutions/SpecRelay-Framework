# Language Profile: JavaScript / TypeScript

## Tier

Tier 1: fully profiled.

## Applies To

Web apps, Node.js APIs, CLIs, desktop apps, React Native apps, and full-stack JavaScript or TypeScript projects.

## Common Package Managers

- npm
- pnpm
- yarn
- bun

## Common Commands

- Install: `npm install`
- Build: `npm run build`
- Test: `npm test`
- Lint: `npm run lint`
- Format: `npm run format`

Project specs may override these commands.

## Common Test Tools

- Mocha + Chai
- Jest
- Vitest
- Playwright
- Cypress
- Testing Library
- Supertest

## Common Source Layouts

- `src/`
- `app/`
- `pages/`
- `components/`
- `lib/`
- `tests/`
- `__tests__/`

## Agent Cautions

- Detect the package manager from lockfiles.
- Do not mix test frameworks without a spec reason.
- Preserve existing module system conventions.
- Check TypeScript config before changing imports or path aliases.

