# Testing Specs

Testing specs define what evidence proves a feature works.

Use this folder for:

- test strategy
- quality gates
- regression suites
- manual QA scripts
- browser/device matrices
- verification checklists

## Default Testing Stack

Use these tools by default unless a project-specific stack spec says otherwise.

- Playwright: end-to-end browser tests, UI flows, interaction checks, cross-browser behavior, screenshots, and visual verification.
- Mocha: unit and integration test runner.
- Chai: assertions for Mocha tests.

## Tool Selection

- Use Mocha + Chai when testing logic that does not require a real browser.
- Use Playwright when testing rendered UI, navigation, forms, responsive behavior, browser APIs, or full user journeys.
- Use Playwright screenshots when visual layout, spacing, or regression evidence matters.
- Use both layers when acceptance criteria include business logic and user-facing behavior.

## Verification Plan Template

```md
# Verification Plan: <name>

## Feature Under Test

## Acceptance Criteria Covered

## Automated Checks

- Mocha + Chai command:
- Playwright command:
- Expected result:

## Manual Checks

- Step:
- Expected result:

## Regression Risk

## Evidence Required
```
