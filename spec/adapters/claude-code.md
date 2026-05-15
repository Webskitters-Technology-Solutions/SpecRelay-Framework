# Adapter: Claude Code

Use this adapter when running SpecRelay tasks in Claude Code.

## Recommended Context

Start with:

- `spec/agents/agent-contract.md`
- `spec/agents/context-loading.md`
- the active task packet

## Workflow

1. Paste or reference the task packet.
2. Tell Claude Code to read only the listed files first.
3. Ask it to summarize assumptions before editing.
4. Require output in `spec/agents/agent-output-format.md`.

## Prompt Starter

```md
You are working inside SpecRelay.

Read only:
- spec/agents/agent-contract.md
- spec/agents/context-loading.md
- <task-packet>

Do not broaden scope unless blocked. Report verification honestly.
```

