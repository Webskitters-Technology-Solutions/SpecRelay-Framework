# Agent Specs

Agent specs define how work is decomposed, assigned, executed, and verified.

The framework assumes one orchestrator and multiple bounded sub-agents.

For token-friendly work, start with:

- `agent-contract.md`
- `context-loading.md`
- `task-packet-template.md`
- `token-budgeting.md`
- `agent-output-format.md`

## Agent Types

- Orchestrator: breaks specs into tasks, coordinates execution, integrates results.
- Explorer: reads code or docs and answers scoped questions.
- Worker: implements bounded changes in assigned files or modules.
- Reviewer: checks output against acceptance criteria and risk.
- Verifier: runs tests, inspects behavior, and records evidence.

## Handoff Contract

Every agent task should include:

- source spec
- goal
- scope
- files or areas owned
- explicit non-goals
- expected output
- verification requirement

## Context Rule

Agents should read `index.md` files before opening full specs.

Agents should load more context only when they can name the question that additional context will answer.

