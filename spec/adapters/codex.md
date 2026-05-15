# Adapter: Codex

Use this adapter when running SpecRelay tasks in Codex.

## Recommended Context

Start with:

- `spec/agents/agent-contract.md`
- `spec/agents/context-loading.md`
- the active task packet

## Workflow

1. Ask Codex to inspect the listed context files.
2. Let Codex use repository search to find only files required by the task.
3. For larger work, ask Codex to create or follow an orchestrator plan.
4. Require changed files and verification in the final response.

## Prompt Starter

```md
Use SpecRelay.

Read:
- spec/agents/agent-contract.md
- spec/agents/context-loading.md
- <task-packet>

Follow the task packet exactly. Load more context only if you can name why it is needed.
```

