# CLI

SpecRelay Framework includes a dependency-free Node.js CLI.

Package: `specrelay-framework`

Binary: `specrelay`

## Commands

```sh
specrelay help
specrelay init --blueprint web-saas --target ./my-app
specrelay lint
specrelay validate
specrelay doctor
specrelay new-feature "User Login"
specrelay new-task "Implement User Login"
```

## Init

Creates a SpecRelay scaffold in a target project.

```sh
specrelay init --blueprint web-saas --target ./my-app
```

Use `--force` to overwrite existing framework files.

## Lint

Runs framework validation rules.

```sh
specrelay lint
```

## Validate

Runs spec linting and JSON parse checks for config and schemas.

```sh
specrelay validate
```

## New Feature

Creates a feature spec from `spec/features/template-feature.md`.

```sh
specrelay new-feature "Invite Team Member"
```

## New Task

Creates a task packet from `spec/agents/task-packet-template.md`.

```sh
specrelay new-task "Implement Invite Team Member"
```
