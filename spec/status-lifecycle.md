# Spec Status Lifecycle

Specs move through a simple lifecycle.

## Statuses

### Idea

The need is known, but scope is not clear.

Agents may help refine. Agents should not implement.

### Draft

The spec has initial shape but may be missing acceptance criteria, constraints, or verification.

Agents may ask questions, identify gaps, or propose edits. Agents should not implement unless explicitly instructed.

### Ready

The spec has goal, scope, acceptance criteria, constraints, and verification expectations.

Agents may implement.

### In Progress

An agent or developer is actively working on the spec.

Agents should check progress notes before duplicating work.

### Verified

Implementation satisfies acceptance criteria and verification evidence exists.

Agents may refactor only with a new task packet.

### Shipped

The work is released or merged into the target project.

Agents should treat behavior as established unless a new spec changes it.

### Deprecated

The spec is no longer active.

Agents should not use it as current context unless doing historical analysis.

## Rule

Only `Ready` specs are implementation-ready by default.

