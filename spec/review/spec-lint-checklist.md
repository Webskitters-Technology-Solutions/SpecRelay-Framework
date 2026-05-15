# Spec Lint Checklist

Use this checklist to catch weak specs before agents implement them.

## Invalid Spec Conditions

A spec is invalid for implementation if:

- it has no status
- it has no goal
- it has no acceptance criteria
- it has unresolved open questions but status is `Ready`
- it uses vague requirement language such as "etc." or "as needed"
- it references missing files
- it has no verification notes
- it changes architecture without an ADR
- it changes security behavior without security review
- it has no source reference when generated from `FRD`

## Agent Instruction

If a task references an invalid spec, agents should report the lint issue and stop before implementation unless explicitly instructed to continue.

## Automated Check

Run:

```sh
npm run spec:lint
```

