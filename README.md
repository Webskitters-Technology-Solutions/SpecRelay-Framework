# SpecRelay Framework

SpecRelay Framework is an MCP-driven, cost-aware, evidence-backed framework for spec-based agentic development.

The goal is to make Codex-assisted software work predictable, token-friendly, and cost-efficient by forcing every meaningful action to start from a written specification, use local tools first, run Codex from bounded context, and end with traceable verification evidence.

## Core Idea

Agents should not improvise product direction, architecture, test scope, or acceptance criteria. They should operate inside a spec system that defines:

- what is being built
- why it matters
- who owns each decision
- which agent should perform each task
- what evidence proves the work is done
- how changes are reviewed before they become durable
- what context should be loaded and what should stay out of context

## Workflow Diagram

```mermaid
flowchart TD
    A["Raw documents in FRD"] --> B["FRD ingestion workflow"]
    B --> C["Structured specs"]
    C --> D["Spec review gate"]
    D --> E["Task packet"]
    E --> F["Local tools first"]
    F --> G["Codex execution"]
    G --> H["Verification"]
    H --> I["Fallback or progress log"]
```

## Framework Loop

1. Raw FRD, DSD, wireframes, research, and notes are stored in `FRD/` when available.
2. FRD ingestion converts raw documents into structured specs.
3. Product intent is captured in `spec/product`.
4. Features are broken into executable specs in `spec/features`.
5. Indexes identify the smallest context set needed for the task.
6. Design, development, and testing constraints are attached from `spec/design`, `spec/dev`, and `spec/testing`.
7. A task packet defines scope, acceptance criteria, and verification.
8. The orchestrator turns the spec into an agent workflow when needed.
9. Sub-agents execute bounded tasks with clear inputs and outputs.
10. Results are verified against acceptance criteria.
11. Progress and decisions are recorded in `spec/doc-progress.md` and `spec/decisions`.

## Repository Layout

```text
FRD/                       # Raw source documents for ingestion
spec/
├── adapters/               # Tool-specific usage notes
├── agents/                 # Agent roles, orchestration, and workflows
├── decisions/              # Architecture and process decision records
├── delivery/               # Release and rollback profiles
├── design/                 # UX, UI, interaction, and design-system specs
├── dev/                    # Engineering standards and implementation contracts
├── features/               # Feature-level executable specifications
├── languages/              # Language profiles and support tiers
├── platforms/              # Web, mobile, API, desktop, CLI profiles
├── product/                # Product vision, requirements, personas, and use cases
├── testing/                # Test strategy, verification plans, and quality gates
├── doc-caveman.md          # Minimal operating protocol for simple agent execution
├── doc-global-guidelines.md
├── doc-progress.md
├── doc-rules.md
├── doc-stack.md
├── quickstart.md
└── readme.md
webskitters/                # Optional Webskitters internal standards and blueprints
```

## Start Here

- [Agent entrypoint](AGENTS.md)
- [Quickstart](spec/quickstart.md)
- [Interactive help guide](help.html)
- [GitHub Pages help entry](docs/index.html)
- [Contributors](CONTRIBUTORS.md)
- [Adoption guide](ADOPTION.md)
- [CLI](CLI.md)
- [Distribution](DISTRIBUTION.md)
- [Glossary](GLOSSARY.md)
- [Project profile](spec/project-profile.md)
- [Platform profiles](spec/platforms/README.md)
- [Language profiles](spec/languages/README.md)
- [Testing profiles](spec/testing/profiles/README.md)
- [MCP orchestration](spec/mcp/README.md)
- [Cost optimization policy](spec/mcp/cost-optimization-policy.md)
- [FRD source documents](FRD/README.md)
- [Agent contract](spec/agents/agent-contract.md)
- [Anti-hallucination policy](spec/anti-hallucination-policy.md)
- [Context loading protocol](spec/agents/context-loading.md)
- [Task packet template](spec/agents/task-packet-template.md)
- [Token budgeting guide](spec/agents/token-budgeting.md)
- [Tool adapters](spec/adapters/README.md)
- [Prompt pack](prompts/README.md)
- [CI templates](templates/ci/README.md)
- [Blueprints](blueprints/README.md)
- [Webskitters internal layer](webskitters/README.md)
- [Schemas](schemas/README.md)
- [Roadmap](ROADMAP.md)
- [Security policy](SECURITY.md)

## Evidence Rule

Agents may infer, but they must label inference.

Agents may implement only from source-backed, code-backed, test-backed, command-backed, or human-approved requirements.

Low-confidence requirements, unresolved questions, and unapproved assumptions cannot become `Ready` specs.

## Cost Rule

Use local deterministic tools first, then Codex for model reasoning and implementation.

The framework keeps MCP-based multi-model routing as a future extension point, but the current default rollout is Codex-only. External or premium model routes should be enabled only after project approval for cost, privacy, and handoff controls.

## Definition Of Done

A completed unit of work must include:

- a feature or task spec
- clear acceptance criteria
- implementation notes or changed files
- verification evidence
- unresolved risks or follow-up items
- progress log entry

## FRD Rule

`FRD/` is for source documents and ingestion.

`spec/` is for structured execution context.

Agents should implement from `spec/`, not from raw FRD documents.

## Default Testing Stack

The framework is language-agnostic.

For JavaScript/TypeScript web apps, the default testing stack is:

- Unit and integration: Mocha + Chai
- Browser and E2E: Playwright
- Visual verification: Playwright screenshots when needed

Other platforms and languages should use the profile declared in `spec/project-profile.md`.

## Useful Commands

```sh
npm run specrelay -- help
npm run spec:lint
npm run spec:validate
npm run example:install
npm run example:test
npm run mcp:smoke
```

## Key Contributor

**Ayan Sarkar**  
Title: CTAIO  
Email: cto@webskitters.com  
LinkedIn: https://linkedin.com/in/ayansarkar-webskitters

## Security

Please report security-sensitive issues privately by emailing cto@webskitters.com.

Do not include secrets, tokens, credentials, or private client data in issues, pull requests, specs, prompts, examples, or test fixtures.

## Ownership

SpecRelay Framework is proprietary intellectual property owned by Ayan Sarkar and Webskitters Technology Solutions Pvt. Ltd.

All rights reserved. This framework is not an MIT or open-source project.
