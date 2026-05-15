# Web App Security Checklist

Use this checklist for web application features.

## Authentication

- [ ] Login, logout, and session behavior are specified.
- [ ] Password or token handling is specified.
- [ ] Account recovery behavior is specified when relevant.

## Authorization

- [ ] User roles are defined.
- [ ] Protected actions list required permissions.
- [ ] Server-side checks are required for privileged actions.

## Input Validation

- [ ] User inputs have validation rules.
- [ ] Server-side validation is required for trusted decisions.
- [ ] Error messages avoid leaking sensitive details.

## Privacy And PII

- [ ] PII fields are identified.
- [ ] Logging rules exclude sensitive values.
- [ ] Data retention expectations are stated when relevant.

## Secrets

- [ ] Secrets are not committed.
- [ ] Environment variable names are documented without values.
- [ ] Secret rotation impact is considered when relevant.

## File Uploads

- [ ] Accepted file types are listed.
- [ ] Size limits are listed.
- [ ] Storage and access rules are specified.

## Dependencies

- [ ] New dependencies are justified.
- [ ] License and security risk are reviewed when relevant.

