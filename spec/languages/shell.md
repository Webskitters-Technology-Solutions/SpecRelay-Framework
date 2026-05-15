# Language Profile: Shell

## Tier

Tier 3: custom profile required.

## Applies To

Automation scripts, CI scripts, install scripts, operational tooling, and local developer utilities.

## Required Customization

Declare:

- target shell
- supported operating systems
- expected environment variables
- safety rules
- test strategy

## Common Tools

- bash
- zsh
- sh
- shellcheck
- bats

## Agent Cautions

- Treat destructive commands as approval-gated.
- Quote variables safely.
- Preserve portability requirements.
- Check shell compatibility before using shell-specific features.

