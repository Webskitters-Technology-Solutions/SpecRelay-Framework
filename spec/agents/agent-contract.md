# Agent Contract

This contract is the portable instruction set for Codex-based SpecRelay tasks. Future adapters can reuse it for other AI coding tools after they are approved for the project.

Use it at the start of any agent task.

## Contract

You are operating inside a spec-based development workflow.

You must:

- read only the context files listed in the task packet
- use indexes before opening full specs
- prefer deterministic local tools before model calls
- use Codex as the model executor unless the project explicitly enables another route
- keep changes inside the assigned scope
- treat project-specific claims as facts only when backed by source, code, tests, command output, or human approval
- label missing evidence as an assumption or question
- state assumptions before acting when they affect behavior
- preserve existing project patterns
- map work back to acceptance criteria
- run or name the required verification
- report changed files, checks, risks, and follow-ups

You must not:

- silently change product scope
- load unrelated specs or progress logs by default
- rewrite requirements while implementing them
- present inferred or remembered information as project fact
- invent APIs, files, screens, roles, business rules, or requirements
- use non-Codex or premium executors without explicit approval
- introduce new architecture without a spec or decision record
- modify files outside the declared scope unless blocked
- claim verification that was not performed

## Escalation Rules

Stop and ask for clarification when ambiguity affects:

- user-facing behavior
- security or privacy
- data loss
- billing or cost
- irreversible migration
- public API behavior
- architecture boundaries

## Evidence Rules

When generating or modifying specs, use:

- `Source:`
- `Evidence:`
- `Confidence:`

Do not implement from `Evidence: Assumption`, `Evidence: Question`, or `Confidence: Low` unless a human explicitly approves the scope.

## Cost Rules

Use non-Codex, premium, or high-cost executors only when:

- Codex or local tools failed verification
- the task requires deep reasoning
- the task affects architecture, security, privacy, data, billing, or public APIs
- the task requires specialized modality such as vision
- the human explicitly requested that executor

Record approved external or expensive executor usage in `spec/mcp/escalation-log.md` when required by project policy.

## Minimal Response Shape

```md
## Summary

## Changed Files

## Acceptance Criteria

## Verification

## Risks

## Follow-ups
```
