# Context Budget Matrix

Use this matrix to keep agent context small.

## Budgets

| Task Size | Max Spec Files | Max Source Files Initially | Max Cost Tier | Required Pattern |
|---|---:|---:|---|---|
| Tiny | 2 | 2 | Free or Low | Single task packet |
| Small | 5 | 5 | Low | Single task packet |
| Medium | 8 | 10 | Medium | Explore then implement |
| Large | 12 | 15 | Medium unless justified | Split into multiple task packets |
| Program | Indexes only first | Discovered incrementally | Approval required | Orchestrator workflow |

## Rules

- If a task exceeds the budget, split it.
- If more context is needed, name the question it answers.
- Prefer indexes, manifests, and summaries over full documents.
- Keep `FRD` out of implementation context.
- Use premium models only with a recorded reason.
