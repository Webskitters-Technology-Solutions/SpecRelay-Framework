# Human Approval Gates

Some decisions must be approved by a human before agents continue.

## Approval Required

Human approval is required for:

- marking a feature spec as `Ready`
- product scope changes
- architecture decisions
- database migrations
- authentication or authorization behavior
- payment or billing flows
- security or privacy behavior
- destructive operations
- public API changes
- dependency changes with security or licensing impact
- generated specs with unresolved business questions

## Approval Record

Use this format in the relevant spec or progress log:

```md
## Human Approval

- Approved by:
- Date:
- Scope approved:
- Conditions:
```

