# Progress Log

Use this file to record framework-level progress, decisions, and unresolved questions.

## Format

```md
## YYYY-MM-DD - <short title>

### Context

What changed or what decision was made.

### Evidence

- Spec:
- Changed files:
- Verification:

### Follow-ups

- [ ] Item
```

## 2026-05-15 - Initial framework scaffold

### Context

Started defining SpecRelay Framework as an MCP-driven, cost-aware, evidence-backed framework for spec-based agentic development.

### Evidence

- Spec folders created for product, features, design, development, testing, and agents.
- Placeholder docs expanded into an initial operating model.

### Follow-ups

- [ ] Add first complete feature spec example.
- [ ] Add orchestrator workflow examples.
- [ ] Add sub-agent role cards.
- [ ] Add verification checklist examples.

## 2026-05-15 - Token-friendly agent protocol

### Context

Added portable framework primitives for developers using Codex, Claude Code, Windsurf, Antigravity, and similar AI coding tools.

### Evidence

- Spec: `agents/agent-contract.md`
- Spec: `agents/context-loading.md`
- Spec: `agents/task-packet-template.md`
- Spec: `agents/token-budgeting.md`
- Spec: `adapters/README.md`
- Spec: `quickstart.md`

### Follow-ups

- [ ] Add complete example task packet.
- [ ] Add example project using the framework.
- [ ] Add sample ADR.

## 2026-05-15 - FRD ingestion layer

### Context

Added a raw source-document layer for FRD, DSD, wireframes, research, and notes. Added an ingestion workflow that converts raw documents into structured specs before implementation.

### Evidence

- Source folder: `FRD/`
- Manifest: `FRD/manifest.md`
- Workflow: `spec/agents/workflows/frd-ingestion.md`
- Template: `spec/product/product-brief-template.md`
- Template: `spec/design/screen-map-template.md`
- Template: `spec/testing/acceptance-map-template.md`

### Follow-ups

- [ ] Add a sample FRD document.
- [ ] Add a generated sample feature spec.
- [ ] Add a complete FRD ingestion task packet.

## 2026-05-15 - Adoption and safety layer

### Context

Added root agent entrypoint, review gates, spec linting, security checks, context budget matrix, task packet examples, and a worked todo web app example.

### Evidence

- Entrypoint: `AGENTS.md`
- Review: `spec/review/`
- Security: `spec/security/`
- Context budget: `spec/agents/context-budget-matrix.md`
- Task packets: `spec/agents/task-packets/`
- Example: `examples/todo-web-app/`

### Follow-ups

- [ ] Add automated spec lint CLI.
- [ ] Add a full runnable example application.
- [ ] Add CI examples for Mocha, Chai, and Playwright.

## 2026-05-15 - Usable kit layer

### Context

Added dependency-free spec linting, runnable todo web app example, prompt pack, CI template, adoption guide, versioning, glossary, and proprietary governance docs.

### Evidence

- Script: `scripts/spec-lint.js`
- Script: `package.json`
- Example app: `examples/todo-web-app/src/`
- Unit tests: `examples/todo-web-app/tests/unit/`
- E2E tests: `examples/todo-web-app/tests/e2e/`
- CI template: `templates/ci/github-actions.yml`
- Prompt pack: `prompts/`
- Adoption guide: `ADOPTION.md`
- Glossary: `GLOSSARY.md`

### Follow-ups

- [ ] Decide whether to publish as a template repository.
- [ ] Add more blueprints for common web app types.
- [ ] Add optional CLI init command.

## 2026-05-15 - Universal platform and language profiles

### Context

Expanded SpecRelay from a web-oriented kit into a universal framework for web, mobile, API, desktop, CLI, and custom projects across multiple language ecosystems.

### Evidence

- Project profile: `spec/project-profile.md`
- Config: `specrelay.config.json`
- Platform profiles: `spec/platforms/`
- Language profiles: `spec/languages/`
- Testing profiles: `spec/testing/profiles/`
- Delivery profiles: `spec/delivery/`
- Cross-platform feature template: `spec/features/template-cross-platform-feature.md`
- Capability matrix: `spec/capability-matrix.md`

### Follow-ups

- [ ] Add profile-specific example projects.
- [ ] Add optional config-aware CLI commands.
- [ ] Add profile validation to spec linting.

## 2026-05-15 - Config, schemas, blueprints, and governance

### Context

Added richer framework configuration, config-aware lint checks, JSON schemas, starter blueprints, and public governance docs.

### Evidence

- Config: `specrelay.config.json`
- Linter: `scripts/spec-lint.js`
- Schemas: `schemas/`
- Blueprints: `blueprints/`
- Security policy: `SECURITY.md`
- Roadmap: `ROADMAP.md`
- Release process: `RELEASE_PROCESS.md`
- Support policy: `SUPPORT.md`
- Maintainers guide: `MAINTAINERS.md`

### Follow-ups

- [ ] Add full JSON schema validation to the linter.
- [ ] Add blueprint copy/init command.
- [ ] Add docs website.

## 2026-05-15 - Anti-hallucination evidence layer

### Context

Added evidence policy, assumptions log, traceability source map, evidence checklist, evidence output format, and linter checks for weak `Ready` specs.

### Evidence

- Policy: `spec/anti-hallucination-policy.md`
- Assumptions: `spec/assumptions/`
- Traceability: `spec/traceability/`
- Review: `spec/review/evidence-checklist.md`
- Agent output: `spec/agents/evidence-output-format.md`
- Linter: `scripts/spec-lint.js`

### Follow-ups

- [ ] Add source-map validation to the linter.
- [ ] Add assumption approval validation to the linter.
- [ ] Add structured Markdown parser for stronger evidence checks.

## 2026-05-15 - MCP-driven cost-aware routing

### Context

Added MCP-driven multi-model orchestration docs and cost optimization rules so SpecRelay can choose the cheapest capable executor for each task and escalate only when justified.

### Evidence

- MCP docs: `spec/mcp/`
- Cost policy: `spec/mcp/cost-optimization-policy.md`
- Routing policy: `spec/mcp/routing-policy.md`
- Fallback policy: `spec/mcp/fallback-policy.md`
- Handoff contract: `spec/mcp/handoff-contract.md`
- Config: `specrelay.config.json`
- Linter: `scripts/spec-lint.js`

### Follow-ups

- [ ] Add real MCP server examples.
- [ ] Add model benchmark/evaluation records.
- [ ] Add cost reporting to future CLI.

## 2026-05-15 - CLI, MCP server example, validation, and distribution

### Context

Implemented the first practical tooling path for SpecRelay: CLI commands, validation entrypoint, MCP cost-router server example, and distribution documentation.

### Evidence

- CLI: `bin/specrelay.js`
- Package metadata: `package.json`
- CLI docs: `CLI.md`
- Distribution docs: `DISTRIBUTION.md`
- MCP example: `examples/mcp/cost-router-server/`

### Follow-ups

- [ ] Publish package after choosing final package name.
- [ ] Replace MCP-style example transport with official SDK server when package policy is decided.
- [ ] Add structured spec export command.

## 2026-05-15 - Webskitters internal layer

### Context

Added optional Webskitters-specific standards, delivery checklist, internal routing policy, and generic client project blueprints.

### Evidence

- Internal layer: `webskitters/`
- Engineering standards: `webskitters/engineering-standards.md`
- Delivery checklist: `webskitters/delivery-checklist.md`
- Routing policy: `webskitters/internal-agent-routing-policy.md`
- Blueprints: `webskitters/cms-blueprint/`, `webskitters/ecommerce-blueprint/`, `webskitters/crm-blueprint/`

### Follow-ups

- [ ] Add project-specific Webskitters profiles only inside project repositories.
- [ ] Add internal pilot feedback after first usage.

## 2026-05-15 - Codex-only active rollout

### Context

Updated SpecRelay so the initial Webskitters usage path keeps Codex as the active model executor. Multi-model MCP routing remains documented as a future extension point, but non-Codex model execution now requires explicit project approval.

### Evidence

- Config: `specrelay.config.json`
- Routing policy: `spec/mcp/routing-policy.md`
- Model/tool registry: `spec/mcp/model-tool-registry.md`
- Cost policy: `spec/mcp/cost-optimization-policy.md`
- Internal policy: `webskitters/internal-agent-routing-policy.md`
- Help pages: `help.html`, `docs/index.html`

### Follow-ups

- [ ] Add approved-provider profiles only after Webskitters decides to enable non-Codex executors.
- [ ] Add real cost tracking before premium or external model routing is enabled.
