# Language Profile: Rust

## Tier

Tier 2: supported by generic profile.

## Applies To

CLIs, services, systems software, WebAssembly, libraries, and performance-sensitive tools.

## Common Commands

- Build: `cargo build`
- Test: `cargo test`
- Lint: `cargo clippy`
- Format: `cargo fmt`

## Common Test Tools

- cargo test
- proptest
- insta
- criterion

## Common Source Layouts

- `src/`
- `tests/`
- `benches/`
- `examples/`
- `crates/`

## Agent Cautions

- Preserve ownership and lifetime clarity.
- Avoid adding unsafe code without approval.
- Check feature flags before changing dependencies.
- Use idiomatic error handling.

