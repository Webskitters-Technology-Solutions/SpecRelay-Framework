# MCP Orchestration

SpecRelay Framework supports MCP-driven multi-model and multi-tool orchestration.

Current rollout mode is `codex-only`: Codex performs the model executor and orchestrator role, with local deterministic tools used first for search, lint, tests, builds, and verification.

Multi-model routing remains part of the framework design, but additional executors should be treated as future MCP extension points until a project explicitly approves providers, budgets, privacy rules, and handoff controls.

## Core Rule

Use local deterministic tools first, then Codex. Do not route to other model providers until they are approved for the project.

## Files

- `server-registry.md`
- `model-tool-registry.md`
- `routing-policy.md`
- `cost-optimization-policy.md`
- `fallback-policy.md`
- `handoff-contract.md`
- `budget-policy.md`
- `escalation-log.md`
- `security-policy.md`

## Execution Order

1. Classify the task.
2. Identify required capabilities.
3. Prefer deterministic local tools when possible.
4. Use Codex for model reasoning or implementation when local tools are insufficient.
5. Send a bounded handoff packet.
6. Verify output.
7. Escalate or fallback only when justified.
8. Log routing, cost, and verification evidence.
