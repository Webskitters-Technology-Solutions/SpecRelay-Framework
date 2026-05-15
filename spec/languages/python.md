# Language Profile: Python

## Tier

Tier 1: fully profiled.

## Applies To

APIs, web apps, automation, data tools, AI applications, CLIs, and services.

## Common Package Managers

- uv
- pip
- poetry
- pipenv

## Common Commands

- Install: `uv sync` or `pip install -r requirements.txt`
- Test: `pytest`
- Lint: `ruff check .`
- Format: `ruff format .` or `black .`
- Type check: `mypy .` or `pyright`

Project specs should choose exact commands.

## Common Test Tools

- pytest
- unittest
- doctest
- Playwright for Python
- requests/httpx test clients

## Common Source Layouts

- `src/`
- `<package_name>/`
- `app/`
- `tests/`
- `pyproject.toml`

## Agent Cautions

- Prefer `pyproject.toml` as the source of tooling truth.
- Preserve virtual environment and package manager conventions.
- Avoid changing public function signatures without a spec.
- Be careful with migrations, async behavior, and dependency pins.

