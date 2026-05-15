# Example: Todo Web App

This example shows the SpecRelay flow for a small web application.

It is intentionally minimal. The goal is to demonstrate the framework, not to provide a production app.

## Flow Demonstrated

```text
FRD source document
→ FRD ingestion
→ product brief
→ feature spec
→ task packet
→ tests and implementation
```

## Files

- `FRD/manifest.md`
- `FRD/requirements/todo-frd.md`
- `spec/product/product-brief.md`
- `spec/features/todo-list.md`
- `spec/agents/task-packets/implement-todo-list.md`

## Run It

```sh
npm install
npm test
```

Tests use:

- Mocha + Chai for todo state logic
- Playwright for the browser flow
