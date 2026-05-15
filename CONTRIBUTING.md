# Contributing

Thank you for improving SpecRelay.

SpecRelay Framework is proprietary intellectual property owned by Ayan Sarkar and Webskitters Technology Solutions Pvt. Ltd.

Contributions are accepted only through authorized Webskitters internal processes unless the owners approve otherwise in writing.

## Contribution Principles

- Keep the framework tool-agnostic.
- Prefer small Markdown artifacts over large monolithic docs.
- Preserve token-friendly context loading.
- Add examples when adding a new workflow.
- Keep implementation optional unless the feature needs automation.

## Before Opening A PR

- Run `npm run spec:lint`.
- Check changed docs for broken links.
- Update indexes when adding specs.
- Update `CHANGELOG.md` for user-facing changes.
- Update schemas when changing machine-readable config shapes.
- Update blueprints when changing adoption flow.

## Adding A New Workflow

1. Add the workflow under `spec/agents/workflows/`.
2. Add it to `spec/agents/workflows/README.md`.
3. Add it to `spec/agents/index.md` if it is a primary workflow.
4. Add a task packet example when useful.
