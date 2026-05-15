# CMS Blueprint

Use this blueprint for content management systems.

This is a generic CMS blueprint. Do not assume any specific project name, client, or product.

## Common Modules

- authentication
- roles and permissions
- dashboard
- content types
- media library
- page management
- menu/navigation management
- SEO fields
- audit logs
- settings

## Common Specs

- content model spec
- editor workflow spec
- media handling spec
- permissions spec
- publishing workflow spec
- rollback/versioning spec

## Common Risks

- unclear permission boundaries
- unsafe file uploads
- missing audit trail
- content migration complexity
- SEO metadata inconsistency

## Testing Notes

- Unit tests for content helpers and permissions.
- Integration tests for content APIs.
- Browser tests for editor workflows.
- Security review for auth, uploads, and permissions.

