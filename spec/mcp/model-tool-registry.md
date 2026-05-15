# Model And Tool Registry

Use this registry to describe available executors without making any single model the default.

| Executor | Type | Capability Tier | Cost Tier | Latency | Best For | Avoid For | Interface | Fallback |
|---|---|---|---|---|---|---|---|---|
| local-deterministic-tools | Tool | Deterministic | Free | Fast | tests, lint, format, search, build | reasoning | shell/MCP | manual |
| low-cost-coding-model | Model | Basic | Low | Fast | small edits, docs, boilerplate | architecture, security | MCP/API | mid-coding-model |
| mid-coding-model | Model | Standard | Medium | Medium | normal implementation, refactors, tests | deep ambiguity | MCP/API | premium-reasoning-model |
| premium-reasoning-model | Model | Advanced | High | Slower | architecture, security, ambiguous planning | routine edits | MCP/API | human review |
| vision-design-model | Model | Specialized | Medium or High | Medium | Figma, images, UI interpretation | repo-wide refactors | MCP/API | manual design notes |

## Cost Tiers

- Free: local deterministic tools or already-paid local operations.
- Low: inexpensive model calls.
- Medium: normal coding/reasoning model calls.
- High: premium models, long context, expensive modalities, or paid external tools.

## Rule

The orchestrator must select the cheapest executor that satisfies the task capability and verification requirements.

