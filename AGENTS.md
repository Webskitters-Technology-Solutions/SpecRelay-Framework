# AGENTS.md

Use SpecRelay Framework.

Start here:

- `spec/quickstart.md`
- `spec/agents/agent-contract.md`
- `spec/anti-hallucination-policy.md`
- `spec/agents/context-loading.md`
- `spec/agents/task-packet-template.md`
- `spec/mcp/cost-optimization-policy.md`
- `spec/mcp/routing-policy.md`

Core rule:

- `FRD/` is raw source material for ingestion.
- `spec/` is structured execution context.
- Current rollout mode is Codex-only for model execution.
- Use local deterministic tools before Codex whenever possible.

Do not load `FRD/` during implementation unless the task is FRD ingestion, clarification, or spec regeneration.

Before editing:

1. Read the active task packet.
2. Read only the listed context files.
3. Use indexes before opening full specs.
4. Keep changes inside the declared scope.
5. Treat project facts as facts only when backed by evidence.
6. Do not route to non-Codex models unless the project explicitly enables them.

After editing:

1. Map work to acceptance criteria.
2. Run or name required verification.
3. Report changed files, checks, risks, and follow-ups.
