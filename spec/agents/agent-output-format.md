# Agent Output Format

Agents should return predictable, compact completion reports.

## Standard Output

```md
## Summary

<One to three bullets or a short paragraph.>

## Changed Files

- <path>: <what changed>

## Acceptance Criteria

- [x] <criterion>: <evidence>
- [ ] <criterion>: <reason not completed>

## Verification

- <command or check>: <result>

## Risks

- <risk or "None known">

## Follow-ups

- <item or "None">
```

## Review Output

For code review, findings come first.

```md
## Findings

- [P1] <issue>
  File: <path>
  Evidence: <short evidence>
  Fix: <suggested fix>

## Open Questions

## Spec Match

## Test Gaps
```

