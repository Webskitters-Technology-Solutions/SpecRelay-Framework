# Framework Rules

These are hard rules for spec-based agentic development.

## Spec Rules

- A feature cannot be considered ready without acceptance criteria.
- Acceptance criteria must be testable or reviewable.
- Non-goals must be listed when scope is likely to expand.
- Unknowns must be marked as assumptions, questions, or risks.
- Specs should be updated when implementation discovers new constraints.

## Agent Rules

- Agents must stay inside their assigned responsibility.
- Agents must report changed files and verification steps.
- Agents must not silently change product scope.
- Agents must ask for clarification when ambiguity affects user-facing behavior, data loss, security, cost, or irreversible decisions.
- Agents should prefer existing project patterns over new abstractions.

## Orchestration Rules

- The orchestrator decomposes work into bounded tasks.
- Each task must have inputs, expected outputs, and validation criteria.
- Parallel agents should have disjoint write scopes when possible.
- Integration happens after individual task verification.
- The final response must map completed work back to the spec.

## Review Rules

- Review starts with risks, bugs, missing tests, and spec mismatches.
- Style comments should not outrank correctness issues.
- A completed review must identify whether the implementation satisfies the acceptance criteria.
