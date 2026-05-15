# Adapter: Antigravity

Use this adapter when running SpecRelay tasks in Antigravity.

## Recommended Context

Start with:

- `spec/agents/agent-contract.md`
- `spec/agents/context-loading.md`
- the active task packet

## Workflow

1. Provide the task packet as the primary instruction.
2. Use indexes to select relevant specs.
3. Keep exploration bounded to the task scope.
4. Ask for verification evidence mapped to acceptance criteria.

## Prompt Starter

```md
Follow SpecRelay.

Primary instruction:
- <task-packet>

Required framework files:
- spec/agents/agent-contract.md
- spec/agents/context-loading.md

Keep context minimal and report any expansion before using it.
```

