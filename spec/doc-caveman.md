# Caveman Config

This document defines the simplest possible operating mode for agents.

Use Caveman mode when a task should be executed with minimal process, direct language, and no speculative architecture.

## Protocol

1. Read the relevant spec.
2. State the goal in one sentence.
3. Identify missing blockers only.
4. Make the smallest useful change.
5. Run the required verification.
6. Report changed files, checks, and remaining risks.

## Language Rules

- Use short sentences.
- Avoid abstract strategy language.
- Name files and commands directly.
- Do not invent future phases unless needed.

## Good For

- small fixes
- doc updates
- test additions
- narrow refactors
- quick verification passes

## Not Good For

- product discovery
- architecture redesign
- security-sensitive changes
- unclear user-facing behavior
- multi-agent execution
