# Adoption Guide

Use this guide to add SpecRelay Framework to a project.

## Option A: Copy Into A Project

Best for most teams.

Copy:

- `AGENTS.md`
- `FRD/`
- `spec/`
- `scripts/spec-lint.js`
- relevant `prompts/`

Then add this script to the project `package.json`:

```json
{
  "scripts": {
    "spec:lint": "node scripts/spec-lint.js"
  }
}
```

## Option B: Template Repository

Best for greenfield projects.

Use this repository as a starting point, then replace the example app with your application code.

## Option C: CLI Init

Best for repeatable setup.

```sh
specrelay init --blueprint web-saas --target ./my-app
```

## Option D: Submodule Or Vendor Folder

Best for teams that want to update the framework separately from product code.

Keep framework files in a dedicated folder and copy only:

- root `AGENTS.md`
- project-local `FRD/`
- project-local `spec/`

## First Day Workflow

1. Add raw documents to `FRD/`.
2. Fill `spec/project-profile.md`.
3. Select platform, language, testing, and delivery profiles.
4. Update `FRD/manifest.md`.
5. Run FRD ingestion.
6. Review generated specs.
7. Mark approved specs `Ready`.
8. Create task packets.
9. Implement with your preferred AI coding tool.

## Webskitters Internal Use

For Webskitters projects, also review:

- `webskitters/engineering-standards.md`
- `webskitters/delivery-checklist.md`
- `webskitters/internal-agent-routing-policy.md`
- relevant blueprint under `webskitters/`

Keep project-specific requirements in the project `FRD/` and `spec/` folders.
