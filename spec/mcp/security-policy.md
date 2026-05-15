# MCP Security Policy

MCP tools may access files, external services, paid models, private documents, or production systems.

## Human Approval Required

Human approval is required before:

- sending private FRD documents to external models
- using paid models above the task budget
- writing to external systems
- deploying to production
- accessing credentials or secrets
- running destructive commands
- changing billing, auth, privacy, or data handling behavior

## Data Handling

- Send the smallest context needed.
- Prefer structured specs over raw FRD documents.
- Do not send secrets to model executors.
- Redact private or sensitive data when possible.
- Record external model usage when project policy requires it.

