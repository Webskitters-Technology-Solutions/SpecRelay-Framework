# Language Profile: Scala

## Tier

Tier 3: custom profile required.

## Applies To

JVM services, data systems, Akka/Pekko apps, Spark jobs, and Scala libraries.

## Required Customization

Declare:

- build tool
- Scala version
- effect system or concurrency model
- test framework
- module layout

## Common Tools

- sbt
- Mill
- ScalaTest
- MUnit
- Specs2

## Agent Cautions

- Preserve effect and typeclass conventions.
- Avoid mixing architectural styles.
- Check binary compatibility for libraries.

