# Product Brief: Todo Web App

## Status

Draft

## Source Documents

- `FRD/requirements/todo-frd.md`

## Product Goal

Help an individual user manage a simple local todo list in the browser.

## Users

- Individual user managing personal tasks.

## Core Use Cases

- Add a todo.
- Complete a todo.
- Delete a todo.
- Filter todos by status.

## Business Rules

- Todos are local to the current browser/device.
- No account is required.

## Non-Functional Requirements

- UI should respond immediately to user actions.
- State should persist across page reloads.

## Feature Map

| Feature | User Value | Spec | Status |
|---|---|---|---|
| Todo List | Manage personal tasks | `../features/todo-list.md` | Draft |

## Open Questions

- Should completed items remain visible by default?

## Risks And Assumptions

- Assumption: browser local storage is acceptable for persistence.

