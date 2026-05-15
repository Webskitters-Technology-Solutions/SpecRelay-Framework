# Testing Profile: Web JavaScript / TypeScript

## Applies To

Browser apps, Node-backed web apps, frontend apps, dashboards, and web tools.

## Default Layers

- Unit: Mocha + Chai, Jest, or Vitest
- Integration: Mocha + Chai, Jest, Vitest, or framework test utilities
- E2E: Playwright
- Visual: Playwright screenshots when needed
- Accessibility: Playwright plus axe when configured

## Required Spec Fields

- unit command
- E2E command
- supported browsers
- viewport matrix when responsive behavior matters

