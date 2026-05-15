# Testing Profile: Backend Java / Kotlin

## Applies To

JVM backend services, Spring Boot apps, Ktor apps, and enterprise services.

## Default Layers

- Unit: JUnit
- Integration: Spring Boot Test, Ktor test utilities, or project-specific tools
- Contract: Pact or project-specific contract tests
- API: HTTP client tests

## Required Spec Fields

- Gradle or Maven command
- database setup
- external service strategy
- auth test strategy
- migration checks when relevant

