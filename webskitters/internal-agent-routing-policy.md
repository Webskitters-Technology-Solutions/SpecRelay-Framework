# Webskitters Internal Agent Routing Policy

This policy customizes SpecRelay routing for Webskitters usage.

## Default Rule

Use the cheapest capable executor that can complete the task with acceptable quality and verification.

## Preferred Order

1. Local deterministic tools for search, lint, format, tests, build, and validation.
2. Low-cost model for small docs, summaries, index updates, and boilerplate.
3. Mid-tier coding model for normal implementation and test authoring.
4. Specialized model/tool for visual, design, Figma, mobile, or domain-specific tasks.
5. Premium reasoning model only for high-risk architecture, security, privacy, data, or ambiguous planning.

## Approval Required

Human approval is required before:

- sending private client material to external models
- using premium executors above the project budget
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

