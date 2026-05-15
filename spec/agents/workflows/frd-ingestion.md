# Workflow: FRD Ingestion

Use this workflow to convert raw project documents from `FRD/` into structured, token-friendly specs in `spec/`.

## Use When

- starting a new web application from existing requirements
- importing FRD, DSD, BRD, wireframes, or stakeholder notes
- refreshing specs after source documents change
- generating feature specs before implementation

## Inputs

- `FRD/manifest.md`
- raw documents listed in the manifest
- `spec/features/template-feature.md`
- `spec/status-lifecycle.md`
- `spec/testing/README.md`

## Outputs

The workflow may create or update:

- `spec/product/product-brief.md`
- `spec/product/index.md`
- `spec/features/index.md`
- `spec/features/<feature-name>.md`
- `spec/design/screen-map.md`
- `spec/design/index.md`
- `spec/dev/implementation-notes.md`
- `spec/testing/acceptance-map.md`
- `spec/doc-progress.md`

## Agent Roles

- Orchestrator: decides ingestion scope and output files.
- Extractor: reads raw documents and extracts requirements.
- Structurer: converts extracted material into specs.
- Reviewer: checks generated specs for gaps, duplicates, and ambiguity.

## Routing And Cost

- Preferred executor: low-cost or mid-tier model with strong summarization and structuring ability.
- Max cost tier: Medium by default.
- Premium executor allowed: only for high ambiguity, high volume, or sensitive product/architecture interpretation.
- Fallback: split ingestion by source document and continue with the next cheapest capable executor.

## Steps

1. Read `spec/agents/agent-contract.md`.
2. Read `spec/agents/context-loading.md`.
3. Read `FRD/manifest.md`.
4. Identify only the source documents required for the ingestion task.
5. Extract product goals, users, requirements, business rules, screens, flows, constraints, and open questions.
6. Group related requirements into feature candidates.
7. Create or update product, feature, design, dev, and testing specs.
8. Mark generated feature specs as `Draft` unless acceptance criteria and verification are complete.
9. Update relevant index files.
10. Add an entry to `spec/doc-progress.md`.

## Evidence Classification

Use this classification during ingestion:

- Direct source statement -> requirement with `Evidence: Source-backed` and `Confidence: High`.
- Strong implication from one or more sources -> proposed requirement with `Confidence: Medium`.
- Weak inference -> assumption in `spec/assumptions/index.md`.
- No source -> question, not a requirement.

Generated specs must include:

- requirement IDs
- source references
- evidence labels
- confidence labels
- acceptance criteria mapped to requirement IDs

Generated `Ready` specs must not include:

- `Confidence: Low`
- `Evidence: Assumption`
- `Evidence: Question`
- acceptance criteria without requirement mapping

## Extraction Map

| Raw Source | Structured Output |
|---|---|
| FRD / BRD | Product brief, feature specs, business rules |
| DSD | Design specs, screen map, interaction rules |
| Wireframes | Screen specs, UI states, Playwright visual checks |
| Research | Personas, user needs, success metrics |
| Notes | Decisions, open questions, risks, follow-ups |

## Quality Gate

Generated specs are ready for implementation only when they include:

- goal
- scope
- non-goals
- requirements
- acceptance criteria
- design notes when UI is involved
- testing notes
- risks and assumptions
- source references
- evidence labels
- confidence labels
- acceptance criteria mapped to requirement IDs

## Output Format

```md
## Summary

## Source Documents Read

## Specs Created Or Updated

## Feature Candidates

## Open Questions

## Recommended Next Task Packets
```
