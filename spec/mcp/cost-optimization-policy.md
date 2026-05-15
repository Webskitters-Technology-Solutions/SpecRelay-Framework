# Cost Optimization Policy

SpecRelay Framework is cost-aware by default.

## Default Rule

Use the cheapest capable executor.

Do not use premium or complex models for routine work.

## Executor Order

1. Local deterministic tools.
2. Low-cost model.
3. Mid-tier model.
4. Specialized model.
5. Premium reasoning model.
6. Human review.

## Premium Model Allowed When

- lower-cost executor failed verification
- task requires deep reasoning
- task has high ambiguity
- task affects architecture, security, privacy, data, billing, or public APIs
- task requires specialized modality such as vision or design interpretation
- human explicitly requests a premium executor

## Premium Model Not Allowed For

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

Use this format when selecting a High cost executor:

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

After a premium model produces a plan or difficult reasoning output, implementation should return to the cheapest capable coding executor when possible.
