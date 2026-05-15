# Agent Task Packet: Implement API Feature

## Goal

Implement the API behavior described by the approved feature spec.

## Context Files To Read

Read only these first:

- `spec/agents/agent-contract.md`
- `spec/agents/context-loading.md`
- `spec/features/index.md`
- `<approved-feature-spec>`
- `<related-dev-spec>`
- `<related-testing-spec>`
- `<related-security-spec-if-needed>`

## Files In Scope

- `<api-route-path>`
- `<service-path>`
- `<test-path>`

## Files Out Of Scope

- unrelated APIs
- UI files unless listed
- raw `FRD/` documents

## Acceptance Criteria

- [ ] API behavior matches the feature spec.
- [ ] Validation and error behavior are tested.
- [ ] Security and authorization rules are enforced when relevant.

## Constraints

- Preserve existing API patterns.
- Do not change public contracts beyond the approved spec.

## Cost And Routing Budget

- Task size: Medium
- Max cost tier: Medium
- Preferred executor: coding model with test access
- Fallback executor: next cheapest API-capable executor
- Premium executor allowed: Only for security, architecture, or data ambiguity

## Verification Required

- Mocha + Chai: required
- Playwright: only if API behavior must be verified through UI
- Manual: review public contract changes

## Output Format

- Summary
- Changed Files
- Acceptance Criteria
- Verification
- Risks
- Follow-ups
