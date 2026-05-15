# Agent Task Packet: Ingest Initial Web App FRD

## Goal

Convert raw FRD source documents into structured SpecRelay specs.

## Context Files To Read

Read only these first:

- `spec/agents/agent-contract.md`
- `spec/agents/context-loading.md`
- `spec/agents/workflows/frd-ingestion.md`
- `FRD/manifest.md`

## Files In Scope

- `FRD/manifest.md`
- source documents listed in the manifest for this ingestion
- `spec/product/index.md`
- `spec/features/index.md`
- `spec/design/index.md`
- `spec/testing/index.md`

## Files Out Of Scope

- application source code
- dependency directories
- unrelated existing specs

## Acceptance Criteria

- [ ] Product goals are extracted.
- [ ] Feature candidates are listed.
- [ ] Draft feature specs are created or recommended.
- [ ] Open questions are listed.
- [ ] Updated specs are added to indexes.

## Constraints

- Do not implement code.
- Do not mark generated specs as `Ready`.
- Read only manifest-listed source documents.

## Cost And Routing Budget

- Task size: Medium
- Max cost tier: Medium
- Preferred executor: Codex
- Fallback executor: split ingestion by document
- Non-Codex executor allowed: No unless source ambiguity blocks progress and approval is recorded

## Verification Required

- Mocha + Chai: not required
- Playwright: not required
- Manual: review generated specs with `spec/review/spec-review-checklist.md`

## Output Format

- Summary
- Source Documents Read
- Specs Created Or Updated
- Feature Candidates
- Open Questions
- Recommended Next Task Packets
