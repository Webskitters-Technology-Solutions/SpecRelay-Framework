# Agent Task Packet: Implement Todo List

## Goal

Implement the todo list feature from the approved feature spec.

## Context Files To Read

Read only these first:

- `AGENTS.md`
- `spec/agents/agent-contract.md`
- `spec/agents/context-loading.md`
- `spec/features/index.md`
- `spec/features/todo-list.md`

## Files In Scope

- `src/`
- `tests/`
- `package.json`

## Files Out Of Scope

- `FRD/`
- unrelated specs

## Acceptance Criteria

- [ ] User can add a todo.
- [ ] User can complete a todo.
- [ ] User can delete a todo.
- [ ] User can filter todos.
- [ ] Todos persist across reloads.

## Constraints

- Use Mocha + Chai for logic tests.
- Use Playwright for browser flow tests.
- Do not add accounts or backend sync.

## Cost And Routing Budget

- Task size: Small
- Max cost tier: Low
- Preferred executor: cheapest capable coding executor with file edit access
- Fallback executor: mid-tier coding model if verification fails
- Premium executor allowed: No

## Verification Required

- Mocha + Chai: todo logic tests
- Playwright: add, complete, delete, filter, reload
- Manual: basic UI review

## Output Format

- Summary
- Changed Files
- Acceptance Criteria
- Verification
- Risks
- Follow-ups
