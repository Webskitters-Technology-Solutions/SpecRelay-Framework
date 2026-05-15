# Delivery Profile: Custom

Use this when no built-in delivery profile fits the project.

## Required Fields

- release target
- release command or process
- verification command
- rollback process
- owner
- approval gate

## Agent Rule

Agents must not infer release or rollback behavior for custom delivery profiles.

Use only the process declared in `spec/project-profile.md` or a project delivery spec.

