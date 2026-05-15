# FRD Source Documents

This folder contains raw project source material for web application development.

Use this folder for documents that humans already have, such as:

- FRD: functional requirements documents
- DSD: design specification documents
- BRD: business requirements documents
- wireframes
- user flows
- meeting notes
- research notes
- screenshots
- PDF exports
- stakeholder notes

## Important Rule

`FRD` is the source-material layer.

`spec` is the structured agent-execution layer.

Agents should use this folder during ingestion, discovery, clarification, or spec regeneration. Agents should not load the full `FRD` folder during normal implementation work.

## Recommended Structure

```text
FRD/
├── requirements/
├── design/
├── wireframes/
├── research/
├── notes/
└── manifest.md
```

## Workflow

1. Add raw documents to this folder.
2. Update `manifest.md`.
3. Run the FRD ingestion workflow.
4. Generate or update structured specs in `spec/`.
5. Review and approve generated specs.
6. Implement from approved specs, not raw FRD documents.

