# Adapter: Windsurf

Use this adapter when running SpecRelay tasks in Windsurf.

## Recommended Context

Start with:

- `spec/agents/agent-contract.md`
- `spec/agents/context-loading.md`
- the active task packet

## Workflow

1. Attach or reference the task packet.
2. Pin only the relevant specs and index files.
3. Ask Windsurf to keep edits inside `Files In Scope`.
4. Use Playwright, Mocha, and Chai verification when required by the task.

## Prompt Starter

```md
Use SpecRelay and follow this bounded task packet.

Read the agent contract and context-loading protocol first.
Only inspect files referenced by the packet or required to answer a named blocker.
```

