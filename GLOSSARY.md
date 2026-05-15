# Glossary

## Acceptance Criteria

Testable or reviewable conditions that prove a feature works.

## Acceptance Map

A testing artifact that maps feature criteria to test layers and tools.

## Assumption

An inferred statement that is not yet fully source-backed and may require human approval.

## ADR

Architecture Decision Record. A durable decision that future developers and agents should respect.

## Agent Contract

The portable rules an AI coding agent must follow inside SpecRelay.

## Context Loading

The process for deciding which files an agent should read for a task.

## Cost Tier

A rough price category for an executor: Free, Low, Medium, or High.

## Cheapest Capable Executor

The least expensive model or tool that can complete a task while satisfying capability, privacy, and verification requirements.

## Evidence Label

A marker showing whether a claim is source-backed, code-backed, test-backed, command-backed, human-approved, an assumption, or a question.

## Executor

A model, tool, MCP server, or local deterministic command that can perform part of a task.

## Language Profile

A document that defines conventions, commands, testing tools, and cautions for a programming language ecosystem.

## Platform Profile

A document that defines expected specs, risks, and verification layers for an app type such as web, mobile, API, desktop, or CLI.

## Project Profile

The project-specific source of truth for platform, language, commands, testing, and agent cautions.

## DSD

Design Specification Document. Raw design source material that can be ingested into structured design specs.

## FRD

Functional Requirements Document. Raw source material that can be ingested into structured specs.

## Ingestion

The process of converting raw documents from `FRD/` into structured specs under `spec/`.

## MCP

Model Context Protocol. A way to expose external tools, systems, and model capabilities to an orchestrating agent through callable interfaces.

## Orchestrator

The role that classifies tasks, chooses executors, manages handoffs, verifies output, and triggers fallback.

## Premium Executor

A high-cost model or specialized tool that should be used only when cheaper executors are insufficient.

## Regeneration

The process of updating structured specs after raw source documents change.

## Routing Policy

The rules used to choose the best executor for a task based on capability, cost, context, privacy, and verification needs.

## Spec

A structured Markdown artifact that defines intent, constraints, acceptance criteria, and verification.

## Task Packet

A small, bounded instruction packet for one agent task.

## Traceability

The mapping from requirements and acceptance criteria back to their source evidence.

## Token Budget

A limit on how much context an agent should load for a task.

## Testing Profile

A document that maps a platform/language combination to verification layers and tools.

## Webskitters Internal Layer

Optional company-level standards and blueprints for using SpecRelay inside Webskitters projects.
