# Platform Profile: API Service

## Applies To

REST APIs, GraphQL APIs, RPC services, backend services, workers, and service-to-service systems.

## Required Specs

- API contract
- data model or schema notes
- auth and authorization rules
- error contract
- observability notes
- integration testing plan
- deployment and rollback notes

## Platform Concerns

- request validation
- authentication and authorization
- idempotency
- rate limiting
- data migrations
- backwards compatibility
- observability
- reliability
- security

## Testing Layers

- unit
- integration
- contract
- load or smoke when required
- security review when exposed publicly

## Common Tools

- language-native unit test tools
- Postman/Newman
- Pact
- Supertest
- pytest
- JUnit
- Go test

