# Tool Adapters

Adapters explain how to use the same SpecRelay workflow inside different AI coding tools.

The framework remains tool-agnostic. Each adapter should only describe how to feed the agent contract, context files, and task packet into that tool.

## Adapter Rules

- Keep adapters short.
- Do not duplicate the full framework.
- Link to shared specs instead of copying them.
- Prefer task packets over long prompts.
- Preserve the same acceptance criteria and verification expectations across tools.

## Available Adapters

- `codex.md`
- `claude-code.md`
- `windsurf.md`
- `antigravity.md`

