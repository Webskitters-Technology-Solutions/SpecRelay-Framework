# Fallback Policy

Fallback keeps work moving when an executor fails, runs out of context, becomes unavailable, or cannot satisfy verification.

## Fallback Triggers

- token limit reached
- context limit reached
- rate limit
- unavailable Codex session, model route, or MCP server
- tool call failure
- verification failure
- output violates spec
- cost threshold exceeded
- privacy policy blocks executor

## Fallback Steps

1. Stop the current executor.
2. Save current state in a handoff packet.
3. Record facts, assumptions, changed files, and verification results.
4. Continue with Codex or human review unless another MCP executor is explicitly approved.
5. Continue only from verified state.
6. Log fallback in `escalation-log.md`.

## Rule

Fallback must not rely on hidden chat state.

Any next executor must receive a bounded handoff packet and explicit context files.
