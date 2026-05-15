# Technology And Architecture Documentation

This document records the default technology and architecture expectations for projects using SpecRelay Framework.

Because this framework is intended to guide many possible software projects, stack decisions should be explicit per project rather than assumed globally.

## Stack Record Template

Use this format when defining a project stack.

```md
# Stack: <project-name>

## Runtime

- Language:
- Framework:
- Package manager:
- Build tool:

## Frontend

- UI framework:
- Styling:
- State management:
- Routing:

## Backend

- API style:
- Database:
- Queue/background jobs:
- Auth:

## Testing

- Unit: Mocha + Chai
- Integration: Mocha + Chai
- E2E: Playwright
- Visual: Playwright screenshots and visual assertions when required

## Infrastructure

- Hosting:
- CI/CD:
- Observability:
- Secrets:

## Architecture Constraints

- Constraint:
- Reason:
- Applies to:

## Agent Notes

- Preferred commands:
- Files agents should avoid:
- Required checks before final response:
```

## Default Testing Stack

SpecRelay uses this default JavaScript/TypeScript testing stack unless a project spec overrides it.

- Playwright: browser automation, end-to-end tests, UI interaction tests, screenshot checks, and cross-browser verification.
- Mocha: unit and integration test runner.
- Chai: assertion library for readable expectations.

Agents should choose the smallest test type that proves the acceptance criteria:

- Use Mocha + Chai for pure logic, services, utilities, data transformations, API contract helpers, and fast integration checks.
- Use Playwright when behavior depends on real browser rendering, navigation, forms, accessibility flow, viewport behavior, or client-side interactions.
- Use both when a feature has business logic and user-facing browser behavior.

## Architecture Decision Records

Architecture decisions should be recorded when they change:

- persistence model
- external integrations
- authentication or authorization
- deployment shape
- public APIs
- data ownership
- security posture
- testing strategy
