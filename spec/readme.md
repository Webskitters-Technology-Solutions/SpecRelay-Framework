# SPEC Framework README

This directory contains the operating system for SpecRelay Framework: MCP-driven, cost-aware, evidence-backed spec-based agentic development.

It is designed to let humans and agents collaborate through structured artifacts instead of vague prompts. A good spec gives agents enough context to work independently while keeping human intent, constraints, and review points visible.

The current rollout uses Codex as the active model executor. The framework keeps adapter docs for Claude Code, Windsurf, Antigravity, and similar environments as future compatibility paths after a project approves them.

## Principles

- Specs are the source of truth.
- Agents execute bounded responsibilities.
- Indexes are read before full specs.
- Task packets define the active context.
- Every workflow has inputs, outputs, and validation gates.
- Decisions are written down when they affect future work.
- Progress is tracked as evidence, not status theater.
- Ambiguity should be resolved before implementation when it changes product, architecture, security, or testing behavior.

## Spec Layers

### Product Layer

Defines the problem, users, outcomes, and business logic.

Location: `product/`

### Feature Layer

Turns product intent into buildable units with acceptance criteria.

Location: `features/`

### Design Layer

Defines user flows, interaction behavior, visual standards, accessibility expectations, and design-system contracts.

Location: `design/`

### Development Layer

Defines implementation rules, architecture constraints, coding standards, and integration expectations.

Location: `dev/`

### Testing Layer

Defines what must be verified, how it should be tested, and what evidence proves completion.

Location: `testing/`

### Platform Layer

Defines application platform expectations for web, mobile, API, desktop, CLI, and custom projects.

Location: `platforms/`

### Language Layer

Defines language-specific conventions, commands, testing tools, and agent cautions.

Location: `languages/`

### Delivery Layer

Defines release and rollback expectations by platform.

Location: `delivery/`

### MCP And Cost Layer

Defines tool/model routing, cost optimization, fallback, handoff contracts, and MCP security rules.

Location: `mcp/`

### Agent Layer

Defines the orchestration model, sub-agent responsibilities, workflow templates, and handoff contracts.

Location: `agents/`

### Adapter Layer

Defines how to use the same framework in specific AI coding tools without duplicating the framework.

Location: `adapters/`

### Decision Layer

Defines durable choices that future agents and developers should respect.

Location: `decisions/`

### Review Layer

Defines readiness checks, human approval gates, and spec lint rules.

Location: `review/`

### Evidence Layer

Defines anti-hallucination policy, assumptions, and source traceability.

Locations: `anti-hallucination-policy.md`, `assumptions/`, `traceability/`

### Security Layer

Defines web application security, auth, privacy, and data handling checks.

Location: `security/`

## Standard Workflow

1. Create or update product context.
2. Write a feature spec.
3. Add or update the relevant index entry.
4. Attach design, dev, and testing constraints.
5. Create a task packet.
6. Select the tool adapter.
7. Select the workflow pattern.
8. Assign sub-agent tasks when needed.
9. Implement in bounded steps.
10. Verify against acceptance criteria.
11. Record progress, decisions, and follow-ups.

## Core Files

- `quickstart.md`
- `project-profile.md`
- `capability-matrix.md`
- `agents/agent-contract.md`
- `agents/context-loading.md`
- `agents/task-packet-template.md`
- `agents/context-budget-matrix.md`
- `agents/token-budgeting.md`
- `agents/agent-output-format.md`
- `agents/evidence-output-format.md`
- `review/spec-review-checklist.md`
- `review/evidence-checklist.md`
- `review/human-approval-gates.md`
- `anti-hallucination-policy.md`
- `traceability/source-map.md`
- `assumptions/index.md`
- `security/web-app-security-checklist.md`
- `platforms/README.md`
- `languages/README.md`
- `testing/profiles/README.md`
- `delivery/README.md`
- `mcp/README.md`
- `mcp/routing-policy.md`
- `mcp/cost-optimization-policy.md`
- `mcp/fallback-policy.md`
- `status-lifecycle.md`
- `decision-record-template.md`
