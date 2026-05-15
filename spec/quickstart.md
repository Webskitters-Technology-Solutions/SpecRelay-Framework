# Quickstart

Use this flow to run a token-friendly SpecRelay Framework task in any AI coding tool.

## 0. Ingest Raw Documents

If the project starts from FRD, DSD, wireframes, research, or notes:

1. Add raw documents to `../FRD`.
2. Update `../FRD/manifest.md`.
3. Run `agents/workflows/frd-ingestion.md`.
4. Review generated specs.
5. Continue only from approved specs.

Skip this step when specs already exist and are current.

## 1. Find The Spec

Start with the relevant index:

- Project profile: `project-profile.md`
- Platforms: `platforms/README.md`
- Languages: `languages/README.md`
- Product: `product/index.md`
- Features: `features/index.md`
- Design: `design/index.md`
- Development: `dev/index.md`
- Testing: `testing/index.md`
- Agents: `agents/index.md`
- Decisions: `decisions/index.md`
- Review: `review/index.md`
- Security: `security/index.md`
- Delivery: `delivery/README.md`
- Evidence policy: `anti-hallucination-policy.md`
- Traceability: `traceability/index.md`
- MCP orchestration: `mcp/README.md`
- Cost routing: `mcp/cost-optimization-policy.md`

Do not load the full `FRD` folder for implementation tasks.

## 2. Create A Task Packet

Copy:

- `agents/task-packet-template.md`

Or start from an example:

- `agents/task-packets/examples/frd-ingestion-task.md`
- `agents/task-packets/examples/ui-feature-task.md`
- `agents/task-packets/examples/api-feature-task.md`
- `agents/task-packets/examples/test-only-task.md`
- `agents/task-packets/examples/small-doc-update.md`

Fill in:

- goal
- context files to read
- files in scope
- files out of scope
- acceptance criteria
- cost and routing budget
- verification required

## 3. Choose The Tool Adapter

Use:

- Codex: `adapters/codex.md`
- Claude Code: `adapters/claude-code.md`
- Windsurf: `adapters/windsurf.md`
- Antigravity: `adapters/antigravity.md`

## 4. Run The Agent

Give the agent:

- `agents/agent-contract.md`
- `agents/context-loading.md`
- the task packet
- only the indexed specs required by the task

## 5. Verify And Record

The agent should report:

- changed files
- acceptance criteria status
- Mocha + Chai checks when relevant
- Playwright checks when relevant
- risks and follow-ups

Record durable progress in:

- `doc-progress.md`
