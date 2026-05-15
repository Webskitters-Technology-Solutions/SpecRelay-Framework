# Evidence Checklist

Use this checklist before marking a generated or modified spec as `Ready`.

## Requirement Evidence

- [ ] Every requirement has an ID.
- [ ] Every requirement has a source.
- [ ] Every requirement has an evidence label.
- [ ] Every requirement has a confidence label.
- [ ] No requirement is `Confidence: Low`.
- [ ] No requirement uses `Evidence: Assumption` unless human-approved.
- [ ] No requirement uses `Evidence: Question`.

## Acceptance Criteria Evidence

- [ ] Every acceptance criterion maps to one or more requirement IDs.
- [ ] Every acceptance criterion is testable or reviewable.
- [ ] Verification method is listed.

## Assumption Evidence

- [ ] Assumptions are listed in `spec/assumptions/index.md`.
- [ ] Open assumptions block `Ready` status when implementation-affecting.
- [ ] Accepted assumptions include human approval.

## Traceability

- [ ] Requirements from FRD ingestion appear in `spec/traceability/source-map.md`.
- [ ] Source references point to existing files or approved human input.

