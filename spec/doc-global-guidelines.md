# Global Guidelines

These guidelines apply to every spec, workflow, and agent operating inside this framework.

## Operating Rules

- Prefer written context over implied intent.
- Keep specs small enough to execute and large enough to preserve meaning.
- Separate product decisions from implementation decisions.
- Do not let agents rewrite requirements while implementing them.
- Make assumptions visible.
- Record decisions that future agents would otherwise rediscover.
- Treat tests and verification as part of the spec, not an afterthought.

## Human And Agent Responsibilities

Humans own:

- product direction
- priority
- final acceptance
- subjective quality judgment
- unresolved tradeoffs

Agents own:

- structured analysis
- implementation
- verification
- documentation updates
- surfacing ambiguity, risk, and missing constraints

## Spec Quality Bar

A spec is ready for implementation when it includes:

- goal
- non-goals
- user or system impact
- acceptance criteria
- constraints
- required artifacts
- verification plan
- owner or reviewer

## Traceability

Every meaningful implementation task should point back to:

- the feature spec it satisfies
- the workflow that assigned it
- the tests or checks that verified it
- the progress log entry that closed it
