# Token Budgeting Guide

SpecRelay is designed to reduce unnecessary LLM context.

The goal is not to starve agents of context. The goal is to give them the smallest reliable context set.

## Task Sizes

### Small Task

Use for copy, docs, narrow bug fixes, one component, or one test.

- Spec context: 1 to 3 short files
- Code context: 1 to 3 files
- Agent pattern: single agent
- Expected behavior: no broad exploration

### Medium Task

Use for a feature slice, integration, or behavior change across a few modules.

- Spec context: index plus 2 to 5 specs
- Code context: focused module set
- Agent pattern: explore then implement
- Expected behavior: summarize findings before edits

### Large Task

Use for architecture, multi-feature work, migrations, or broad UI flows.

- Spec context: indexes plus referenced specs
- Code context: discovered incrementally
- Agent pattern: orchestrator plus bounded sub-agents
- Expected behavior: split into task packets

## Token-Saving Rules

- Read indexes before specs.
- Read summaries before detailed sections.
- Load only referenced specs.
- Keep acceptance criteria close to the task.
- Keep progress logs out of active context unless auditing.
- Convert old discussion into active constraints.
- Prefer task packets over long chat prompts.

## Context Budget Checklist

Before starting, answer:

- What is the smallest spec set required?
- Which files are definitely in scope?
- Which files are explicitly out of scope?
- What verification proves the task is done?
- What ambiguity would make implementation unsafe?

