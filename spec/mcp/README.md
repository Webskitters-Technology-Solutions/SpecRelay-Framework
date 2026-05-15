# MCP Orchestration

SpecRelay Framework supports MCP-driven multi-model and multi-tool orchestration.

The orchestrator role may be performed by Codex or another capable agent. The executor for each task should be selected by capability, cost, availability, and verification needs.

## Core Rule

Use the cheapest capable executor, not the strongest available model by default.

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
4. Select the cheapest capable model or tool.
5. Send a bounded handoff packet.
6. Verify output.
7. Escalate or fallback only when justified.
8. Log routing, cost, and verification evidence.
