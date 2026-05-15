# CRM Blueprint

Use this blueprint for customer relationship management systems, sales dashboards, and lead-management platforms.

## Common Modules

- leads
- contacts
- companies/accounts
- deals/opportunities
- activities/tasks
- notes
- pipelines
- reminders
- reporting
- import/export
- role-based access

## Common Specs

- lead lifecycle
- pipeline stage rules
- contact/company data model
- activity tracking
- reporting metrics
- import/export behavior
- permissions spec

## Common Risks

- duplicate records
- unclear ownership rules
- PII exposure
- import/export data loss
- reporting metric ambiguity

## Testing Notes

- Unit tests for lifecycle/status rules.
- Integration tests for import/export.
- E2E tests for lead and deal workflows.
- Security review for PII and role access.

