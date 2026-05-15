# Tool And Model Routing Policy

This policy decides which executor should handle a task.

## Active Rollout Mode

Current mode: `codex-only`.

Codex is the default model executor for planning, implementation, review, and verification orchestration. Local deterministic tools should still be used first for search, lint, tests, builds, formatting, and other verifiable operations.

Other model/provider routes are documented as future MCP extension points. They require explicit project approval before use.

## Routing Principles

1. Use deterministic local tools before LLMs.
2. Use Codex for model reasoning and implementation by default.
3. Use specialized or external models only after the project enables MCP routing for them.
4. Escalate only after verification failure, ambiguity, capability mismatch, or explicit human request.
5. Record routing decisions for expensive or escalated tasks.

## Task Routing Matrix

| Task Type | Preferred Executor | Cost Rule | Escalate When |
|---|---|---|---|
| File search | local deterministic tools | Free only | local tools unavailable |
| Lint/format/test/build | local deterministic tools | Free only | command failure needs diagnosis |
| Small doc update | local edit or Codex | Low max | spec ambiguity appears |
| Boilerplate from approved spec | Codex | Low/Medium | output fails tests |
| Normal feature implementation | Codex | Medium | tests fail repeatedly or architecture unclear |
| Architecture decision | Codex with human approval | Medium by default | security/data impact unresolved |
| Security review | Codex plus human review | Medium by default | findings need validation |
| Figma/design interpretation | Codex with exported design evidence | Medium by default | visual ambiguity remains |
| Browser verification | Playwright/local tools | Free first | browser issue needs reasoning |
| FRD ingestion | Codex | Low/Medium | source ambiguity is high |

## Orchestrator Role

The orchestrator is a role. In the current rollout, Codex performs this role.

The same model or tool may act as:

- orchestrator
- worker
- reviewer
- verifier

Selection depends on task fit, cost, and available interfaces after additional MCP executors are approved.
