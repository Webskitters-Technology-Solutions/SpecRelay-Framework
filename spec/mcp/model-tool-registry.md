# Model And Tool Registry

Use this registry to describe available executors.

For the current Webskitters rollout, Codex is the active default model executor. The broader model slots are retained as future MCP extension points and should not be used until they are explicitly approved and configured.

| Executor | Type | Capability Tier | Cost Tier | Latency | Best For | Avoid For | Interface | Fallback |
|---|---|---|---|---|---|---|---|---|
| local-deterministic-tools | Tool | Deterministic | Free | Fast | tests, lint, format, search, build | reasoning | shell/MCP | manual |
| codex | Model/Agent | Standard | Managed by Codex plan | Medium | spec ingestion, implementation, tests, review, verification orchestration | unapproved external-provider handoff | Codex | human review |
| low-cost-coding-model | Future Model Slot | Basic | Low | Fast | small edits, docs, boilerplate | architecture, security | MCP/API | codex |
| mid-coding-model | Future Model Slot | Standard | Medium | Medium | normal implementation, refactors, tests | deep ambiguity | MCP/API | codex |
| premium-reasoning-model | Future Model Slot | Advanced | High | Slower | architecture, security, ambiguous planning | routine edits | MCP/API | human review |
| vision-design-model | Future Model Slot | Specialized | Medium or High | Medium | Figma, images, UI interpretation | repo-wide refactors | MCP/API | manual design notes |

## Cost Tiers

- Free: local deterministic tools or already-paid local operations.
- Low: inexpensive model calls.
- Medium: normal coding/reasoning model calls.
- High: premium models, long context, expensive modalities, or paid external tools.

## Rule

The orchestrator must select the cheapest executor that satisfies the task capability and verification requirements.

Until multi-model routing is enabled, the only approved model executor is `codex`. Use local deterministic tools before Codex model reasoning whenever possible.
