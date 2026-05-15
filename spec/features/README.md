# Feature Specs

Feature specs turn product intent into buildable, reviewable work.

Each feature spec should be small enough for an agent workflow to execute and clear enough for a reviewer to verify.

## Feature Spec Template

```md
# Feature Spec: <feature-name>

## Status

Draft | Ready | In Progress | Verified | Shipped

## Goal

## Context

## User Story

As a <user>, I want <capability>, so that <outcome>.

## Non-Goals

## Requirements

- Requirement:

## Acceptance Criteria

- [ ] Given <context>, when <action>, then <result>.

## Design Notes

## Dev Notes

## Testing Notes

Default tools:

- Unit: Mocha + Chai
- Integration: Mocha + Chai
- E2E: Playwright
- Visual/browser verification: Playwright screenshots when needed

## Agent Workflow

- Orchestrator:
- Sub-agents:
- Verification:

## Risks And Assumptions

## Done Evidence

- Changed files:
- Tests:
- Review:
```

## Cross-Platform Features

Use `template-cross-platform-feature.md` when a feature spans web, mobile, API, CLI, or multiple client apps.

Use `../capability-matrix.md` before splitting shared and platform-specific behavior.
