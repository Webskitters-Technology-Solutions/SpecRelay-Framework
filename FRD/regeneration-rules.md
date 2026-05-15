# FRD Regeneration Rules

Use these rules when raw source documents change.

## When FRD Changes

1. Update `FRD/manifest.md`.
2. Identify affected documents.
3. Run `spec/agents/workflows/frd-ingestion.md` only for affected areas.
4. Update affected specs only.
5. Mark changed generated specs as `Draft`.
6. Run `spec/review/spec-review-checklist.md`.
7. Require human approval before marking specs `Ready`.

## Do Not

- regenerate unrelated specs
- silently overwrite reviewed specs
- mark generated specs as `Ready` without review
- implement directly from changed raw documents

## Regeneration Report

```md
## FRD Regeneration Report

### Changed Source Documents

### Specs Updated

### Specs Marked Draft

### Open Questions

### Required Human Review
```

