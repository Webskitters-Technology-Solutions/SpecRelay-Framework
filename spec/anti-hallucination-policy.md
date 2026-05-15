# Anti-Hallucination Policy

Agents must not present inferred, guessed, remembered, or generally plausible information as project fact.

Every project-specific claim must be backed by one of:

- source document
- repository file
- test result
- command output
- human approval

If evidence is missing, the agent must label the item as an assumption or question.

## Evidence Labels

Use one of:

- Source-backed: directly supported by a source document.
- Code-backed: directly supported by repository code.
- Test-backed: directly supported by a test result.
- Command-backed: directly supported by command output.
- Human-approved: explicitly approved by a human.
- Assumption: inferred and not yet approved.
- Question: unresolved and not safe to implement.

## Confidence Labels

Use one of:

- High: directly stated or verified.
- Medium: strongly implied by one or more sources.
- Low: inferred, uncertain, or missing direct evidence.

## Readiness Rules

A spec cannot be marked `Ready` when it contains:

- Low-confidence requirements
- unresolved questions
- unapproved assumptions
- requirements without source references
- acceptance criteria that do not map to requirements

## Agent Rules

Agents must:

- cite source files for requirements
- label assumptions explicitly
- log implementation-affecting assumptions
- map acceptance criteria to requirement IDs
- distinguish facts from inferences in final output

Agents must not:

- implement from raw assumptions
- invent APIs, files, screens, roles, or business rules
- use general memory for project-specific facts
- hide uncertainty inside prose

