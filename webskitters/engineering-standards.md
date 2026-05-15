# Webskitters Engineering Standards

These standards apply to Webskitters projects using SpecRelay unless a project spec overrides them.

## General

- Start from specs before implementation.
- Keep project-specific decisions in the project `spec/` folder.
- Prefer existing project patterns over new abstractions.
- Keep changes scoped to the active task packet.
- Run required verification before final handoff.

## Code Quality

- Keep functions and modules focused.
- Avoid broad refactors during feature work.
- Do not introduce dependencies without a reason.
- Document non-obvious decisions in specs or ADRs.
- Keep generated code clearly separated when practical.

## Security And Privacy

- Treat auth, permissions, payments, PII, and data deletion as approval-gated.
- Do not expose secrets in specs, logs, prompts, or model calls.
- Prefer source-backed requirements for sensitive behavior.
- Use `spec/security/` for project security decisions.

## AI Usage

- Use local deterministic tools first, then Codex.
- Use non-Codex or premium models only after explicit approval.
- Do not send private client data to external models without approval.
- Record assumptions and low-confidence inferences.
