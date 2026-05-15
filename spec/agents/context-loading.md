# Context Loading Protocol

This protocol keeps agent work token-friendly.

Agents should load the smallest useful context slice that can complete the task correctly.

## Load Order

1. Agent contract.
2. Task packet.
3. Relevant index file.
4. Specific feature, product, design, dev, or testing spec named by the index.
5. Directly related source files.
6. Additional docs only when the task is blocked without them.

## Always Load

- `spec/agents/agent-contract.md`
- the active task packet

## Load By Task Type

### FRD Ingestion

- `FRD/manifest.md`
- only raw documents listed in the manifest that are required for the ingestion scope
- `spec/agents/workflows/frd-ingestion.md`
- relevant output templates in `spec/product`, `spec/features`, `spec/design`, and `spec/testing`

Agents may read raw FRD documents during ingestion, discovery, clarification, or spec regeneration.

Agents should not read the full `FRD` folder during normal implementation.

### Product Or Requirements Work

- `spec/product/README.md`
- relevant product spec
- relevant feature index entry

### Feature Implementation

- `spec/features/index.md`
- relevant feature spec
- referenced design, dev, and testing specs

### UI Work

- relevant feature spec
- relevant design spec
- relevant testing spec
- source files for the affected screen or component

### Architecture Work

- `spec/dev/index.md`
- relevant dev spec
- relevant ADRs
- source files for affected boundaries

### Testing Work

- `spec/testing/index.md`
- relevant verification plan
- relevant feature spec acceptance criteria

## Do Not Load By Default

- full progress logs
- full `FRD` folder
- unrelated feature specs
- historical ADRs not referenced by the task
- entire folders
- generated files
- dependency directories

## FRD Rule

`FRD` contains raw source material.

`spec` contains structured execution context.

Use `FRD` to generate or repair specs. Use `spec` to implement features.

## Expansion Rule

An agent may load more context only when it can name the question the new file will answer.

Use this format:

```md
Need more context: <file>
Reason: <specific question>
```

## Compression Rule

When a file is long, agents should summarize the relevant section before continuing.

Use this format:

```md
Relevant context summary:
- Constraint:
- Acceptance criterion:
- Open question:
```
