# Platform Profile: CLI Tool

## Applies To

Command-line tools, developer utilities, scripts, and automation tools.

## Required Specs

- command contract
- argument and option reference
- input/output behavior
- error behavior
- exit code contract
- installation notes

## Platform Concerns

- shell compatibility
- stdin/stdout/stderr behavior
- exit codes
- config files
- environment variables
- filesystem safety
- non-interactive usage

## Testing Layers

- unit
- command invocation
- golden output when useful
- cross-platform shell checks when required

## Common Tools

- language-native test tools
- shell test scripts
- snapshot or golden-file tests

