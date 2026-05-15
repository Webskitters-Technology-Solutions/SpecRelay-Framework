# Internal Distribution

SpecRelay Framework is proprietary intellectual property owned by Ayan Sarkar and Webskitters Technology Solutions Pvt. Ltd.

Use these options only for authorized internal Webskitters usage.

## Internal Template Repository

Best for Webskitters developers starting a new project.

Use the repository as a template, then choose a blueprint and fill `spec/project-profile.md`.

## Internal Copy/Vendor

Best for existing projects.

Copy:

- `AGENTS.md`
- `FRD/`
- `spec/`
- `scripts/spec-lint.js`
- `schemas/`
- `specrelay.config.json`

## Internal npm Package

Best for CLI-based adoption.

Package:

```sh
specrelay-framework
```

The package exposes:

```sh
specrelay
```

Current CLI commands include:

- `init`
- `lint`
- `validate`
- `doctor`
- `new-feature`
- `new-task`

## Internal Release Checklist

- [ ] Confirm package name.
- [ ] Confirm contributor metadata.
- [ ] Run `npm run spec:validate`.
- [ ] Run `npm run example:test`.
- [ ] Run `npm run mcp:smoke`.
- [ ] Review `SECURITY.md`.
- [ ] Update `CHANGELOG.md`.
- [ ] Update `VERSION.md`.

## Ownership Notice

SpecRelay Framework is not open source.

All IP rights are reserved by Ayan Sarkar and Webskitters Technology Solutions Pvt. Ltd.
