# Platform Profile: Custom

Use this when the project does not fit a built-in platform profile.

## Required Fields

- platform name
- runtime environment
- source layout
- build command
- test command
- release process
- security concerns
- verification requirements

## Agent Rule

Agents should not assume web, mobile, API, desktop, or CLI behavior for custom platforms.

All platform-specific behavior must be declared in `spec/project-profile.md` or a custom platform spec.

