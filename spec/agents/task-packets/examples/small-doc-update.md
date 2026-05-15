# Agent Task Packet: Small Documentation Update

## Goal

Update a small documentation section without changing framework behavior.

## Context Files To Read

Read only these first:

- `spec/agents/agent-contract.md`
- `spec/agents/context-loading.md`
- `<target-doc>`

## Files In Scope

- `<target-doc>`

## Files Out Of Scope

- unrelated docs
- raw `FRD/` documents
- application source code

## Acceptance Criteria

- [ ] Documentation is accurate.
- [ ] Links and file references are valid.
- [ ] No unrelated sections are changed.

## Constraints

- Keep wording concise.
- Preserve existing document structure.

## Cost And Routing Budget

- Task size: Tiny
- Max cost tier: Low
- Preferred executor: low-cost model or local edit
- Fallback executor: manual review
- Premium executor allowed: No

## Verification Required

- Mocha + Chai: not required
- Playwright: not required
- Manual: read changed section

## Output Format

- Summary
- Changed Files
- Verification
- Risks
