# Agent Task Packet: Add Missing Tests

## Goal

Add tests for existing behavior described by the approved spec.

## Context Files To Read

Read only these first:

- `spec/agents/agent-contract.md`
- `spec/agents/context-loading.md`
- `spec/features/index.md`
- `<approved-feature-spec>`
- `<related-testing-spec>`

## Files In Scope

- `<test-path>`
- source files only as needed to understand behavior

## Files Out Of Scope

- production behavior changes unless required to make the code testable
- raw `FRD/` documents

## Acceptance Criteria

- [ ] Tests cover listed acceptance criteria.
- [ ] Tests fail for the relevant broken behavior when possible.
- [ ] Test commands are documented.

## Constraints

- Do not refactor production code unless necessary and scoped.

## Cost And Routing Budget

- Task size: Small
- Max cost tier: Low
- Preferred executor: cheapest test-capable coding executor
- Fallback executor: mid-tier coding model if tests require refactor reasoning
- Premium executor allowed: No

## Verification Required

- Mocha + Chai: required for unit or integration tests
- Playwright: required for browser behavior
- Manual: not required unless specified

## Output Format

- Summary
- Changed Files
- Acceptance Criteria
- Verification
- Risks
- Follow-ups
