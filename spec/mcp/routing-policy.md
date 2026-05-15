# Tool And Model Routing Policy

This policy decides which executor should handle a task.

## Routing Principles

1. Use deterministic local tools before LLMs.
2. Use the cheapest capable model before premium models.
3. Use specialized models only when the task requires that modality or strength.
4. Escalate only after verification failure, ambiguity, capability mismatch, or explicit human request.
5. Record routing decisions for expensive or escalated tasks.

## Task Routing Matrix

| Task Type | Preferred Executor | Cost Rule | Escalate When |
|---|---|---|---|
| File search | local deterministic tools | Free only | local tools unavailable |
| Lint/format/test/build | local deterministic tools | Free only | command failure needs diagnosis |
| Small doc update | low-cost model or local edit | Low max | spec ambiguity appears |
| Boilerplate from approved spec | low-cost or mid coding model | Low/Medium | output fails tests |
| Normal feature implementation | mid coding model or Codex worker | Medium | tests fail repeatedly or architecture unclear |
| Architecture decision | premium reasoning model | High allowed with reason | security/data impact unresolved |
| Security review | premium reasoning/security-capable model | High allowed with reason | findings need validation |
| Figma/design interpretation | vision-design model | Specialized | visual ambiguity remains |
| Browser verification | Playwright/local tools | Free first | browser issue needs reasoning |
| FRD ingestion | low or mid model first | Low/Medium | source ambiguity is high |

## Orchestrator Role

The orchestrator is a role, not a fixed model.

The same model or tool may act as:

- orchestrator
- worker
- reviewer
- verifier

Selection depends on task fit, cost, and available interfaces.

