# Testing Profile: Custom

Use this when no built-in testing profile fits.

## Required Fields

- unit test command
- integration test command
- system test command
- manual verification
- required environment
- unsupported checks

## Agent Rule

Agents must not infer test commands for custom profiles.

Use only commands declared in `spec/project-profile.md` or a project testing spec.

