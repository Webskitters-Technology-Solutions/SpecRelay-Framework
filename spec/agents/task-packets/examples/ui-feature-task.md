# Agent Task Packet: Implement UI Feature

## Goal

Implement the UI behavior described by the approved feature spec.

## Context Files To Read

Read only these first:

- `spec/agents/agent-contract.md`
- `spec/agents/context-loading.md`
- `spec/features/index.md`
- `<approved-feature-spec>`
- `<related-design-spec>`
- `<related-testing-spec>`

## Files In Scope

- `<ui-component-path>`
- `<route-or-page-path>`
- `<test-path>`

## Files Out Of Scope

- unrelated screens
- backend contracts unless listed
- raw `FRD/` documents

## Acceptance Criteria

- [ ] UI matches approved feature and design specs.
- [ ] Empty, loading, error, and success states are handled when specified.
- [ ] Playwright verifies the primary user flow.

## Constraints

- Preserve existing design system patterns.
- Do not introduce new UI libraries unless approved.

## Cost And Routing Budget

- Task size: Medium
- Max cost tier: Medium
- Preferred executor: coding model with repo edit access
- Fallback executor: next cheapest coding-capable executor
- Premium executor allowed: Only for complex visual/design ambiguity

## Verification Required

- Mocha + Chai: for UI logic if present
- Playwright: required for primary browser flow
- Manual: visual review when Playwright screenshots are insufficient

## Output Format

- Summary
- Changed Files
- Acceptance Criteria
- Verification
- Risks
- Follow-ups
