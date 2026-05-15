# Agent Task Packet Template

Use this template to give any AI coding tool a bounded, token-friendly task.

```md
# Agent Task Packet: <task-name>

## Goal

<One sentence describing the desired outcome.>

## Context Files To Read

Read only these first:

- spec/agents/agent-contract.md
- spec/agents/context-loading.md
- <relevant index>
- <relevant spec>

For FRD ingestion tasks, include:

- FRD/manifest.md
- spec/agents/workflows/frd-ingestion.md

## Files In Scope

- <path>

## Files Out Of Scope

- <path or area>

## Acceptance Criteria

- [ ] <criterion>

## Constraints

- <constraint>

## Evidence Requirements

- Facts must be source-backed, code-backed, test-backed, command-backed, or human-approved.
- Assumptions must be listed separately.
- Do not implement from low-confidence requirements.

## Cost And Routing Budget

- Task size: Tiny | Small | Medium | Large | Program
- Max cost tier: Free | Low | Medium | High
- Preferred executor:
- Fallback executor:
- Premium executor allowed: Yes | No
- Premium executor reason:

## Verification Required

- Mocha + Chai:
- Playwright:
- Manual:

## Output Format

Use:

- Summary
- Changed Files
- Acceptance Criteria
- Verification
- Risks
- Follow-ups
```

## Usage Notes

- Keep task packets short.
- Prefer file paths over prose.
- Include only the specs needed for the task.
- Put large background context in indexed specs, not in the packet.
- Use `FRD` documents for ingestion or clarification, then implement from `spec`.
