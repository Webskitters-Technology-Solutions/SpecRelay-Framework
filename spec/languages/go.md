# Language Profile: Go

## Tier

Tier 2: supported by generic profile.

## Applies To

APIs, CLIs, services, infrastructure tools, and libraries.

## Common Commands

- Build: `go build ./...`
- Test: `go test ./...`
- Format: `gofmt -w`
- Vet: `go vet ./...`

## Common Test Tools

- testing
- testify
- httptest

## Common Source Layouts

- `cmd/`
- `internal/`
- `pkg/`
- `api/`
- `test/`

## Agent Cautions

- Preserve package boundaries.
- Avoid exporting identifiers unnecessarily.
- Keep error handling explicit.
- Check `go.mod` before changing dependencies.

