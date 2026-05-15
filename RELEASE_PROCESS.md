# Release Process

Use this process when releasing a new internal SpecRelay version.

## Steps

1. Update `VERSION.md`.
2. Update `CHANGELOG.md`.
3. Run `npm run spec:lint`.
4. Run `npm run spec:validate`.
5. Run `npm run example:test`.
6. Run `npm run mcp:smoke`.
7. Review new docs for broken local links.
8. Confirm examples still match framework rules.
9. Tag the release.

## Release Checklist

- [ ] Version updated.
- [ ] Changelog updated.
- [ ] Spec lint passes.
- [ ] Spec validation passes.
- [ ] Example tests pass.
- [ ] MCP smoke test passes.
- [ ] README updated.
- [ ] Adoption docs updated when needed.
