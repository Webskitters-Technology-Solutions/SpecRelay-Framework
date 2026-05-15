# Language Profile: Java / Kotlin

## Tier

Tier 1: fully profiled.

## Applies To

Android apps, backend services, enterprise apps, Spring Boot, Ktor, Gradle, Maven, and JVM projects.

## Common Build Tools

- Gradle
- Maven

## Common Commands

- Build: `./gradlew build` or `mvn test`
- Test: `./gradlew test` or `mvn test`
- Android test: `./gradlew testDebugUnitTest`
- Format/lint: project-specific

Project specs should choose exact commands.

## Common Test Tools

- JUnit
- Mockito
- AssertJ
- Spring Boot Test
- Espresso
- Robolectric
- Ktor test utilities

## Common Source Layouts

- `src/main/java`
- `src/main/kotlin`
- `src/test/java`
- `src/test/kotlin`
- `app/src/main`
- `app/src/test`

## Agent Cautions

- Respect package structure.
- Check Gradle/Maven modules before editing.
- Avoid changing public APIs without compatibility review.
- For Android, check lifecycle, permissions, and manifest impact.

