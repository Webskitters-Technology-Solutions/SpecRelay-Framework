# Budget Policy

Budget policy controls token and cost usage for model and tool calls.

## Required Per Task

- task size
- max context files
- max source files
- allowed cost tier
- allowed executor types
- stop conditions
- fallback executor

## Task Budget Defaults

| Task Size | Max Spec Files | Max Source Files | Max Cost Tier |
|---|---:|---:|---|
| Tiny | 2 | 2 | Free or Low |
| Small | 5 | 5 | Low |
| Medium | 8 | 10 | Medium |
| Large | 12 | 15 | Medium unless justified |
| Program | Indexes first | Incremental | Requires approval |

## Stop Conditions

Stop and reroute when:

- context budget is exceeded
- cost tier would exceed task allowance
- source ambiguity blocks implementation
- verification repeatedly fails
- private data would be sent to an unapproved executor

