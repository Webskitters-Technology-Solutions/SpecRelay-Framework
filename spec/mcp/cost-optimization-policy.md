# Cost Optimization Policy

SpecRelay Framework is cost-aware by default.

## Default Rule

Use local deterministic tools first, then Codex.

Do not use external, premium, or complex models for routine work. In the current rollout, non-Codex model routes are disabled unless a project explicitly approves them.

## Executor Order

1. Local deterministic tools.
2. Codex.
3. Human review.
4. Future approved MCP executor.

## External Or Premium Model Allowed When

- local tools or Codex failed verification
- task requires deep reasoning
- task has high ambiguity
- task affects architecture, security, privacy, data, billing, or public APIs
- task requires specialized modality such as vision or design interpretation
- human explicitly approves the executor

## External Or Premium Model Not Allowed For

- formatting
- linting
- simple documentation edits
- file search
- command execution
- repetitive boilerplate
- test execution
- simple renames
- index updates

## Cost Decision Record

Use this format when selecting a non-Codex or High cost executor:

```md
## Cost Decision

- Task:
- Selected executor:
- Cost tier:
- Why cheaper executors are insufficient:
- Expected verification:
- Approved by:
```

## De-Escalation Rule

After an approved external or premium executor produces a plan or difficult reasoning output, implementation should return to Codex when possible.
