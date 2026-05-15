# Webskitters Internal Agent Routing Policy

This policy customizes SpecRelay routing for Webskitters usage.

## Default Rule

Use Codex as the active model executor for now. Use deterministic local tools first whenever they can complete or verify the task.

The multi-model routing layer is reserved for a later rollout after Webskitters approves providers, budgets, privacy rules, and handoff controls.

## Preferred Order

1. Local deterministic tools for search, lint, format, tests, build, and validation.
2. Codex for spec ingestion, docs, implementation, tests, review, and verification orchestration.
3. Human review for architecture, security, privacy, data, payment, or production-impacting decisions.
4. Future MCP model/tool routing only after explicit approval.

## Approval Required

Human approval is required before:

- sending private client material to external models
- using premium executors above the project budget
- enabling any non-Codex model executor
- changing architecture
- changing auth, payments, privacy, or data deletion behavior
- deployment or production-impacting operations

## Routing Log

For escalations, record:

- task
- original executor
- fallback or premium executor
- reason
- cost impact
- verification result

Use `spec/mcp/escalation-log.md` in the project.
