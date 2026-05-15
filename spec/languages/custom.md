# Language Profile: Custom Or Internal Language

## Tier

Tier 3: custom profile required.

## Applies To

Niche languages, internal DSLs, proprietary platforms, and unsupported ecosystems.

## Required Customization

Declare:

- language/runtime name
- compiler or interpreter
- package manager
- source layout
- build command
- test command
- lint or validation command
- generated files
- agent safety rules

## Agent Rule

Agents must not infer conventions for custom or internal languages.

All implementation, testing, and formatting behavior must come from project specs.

