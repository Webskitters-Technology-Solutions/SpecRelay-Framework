# Testing Profile: CLI Generic

## Applies To

Command-line tools in any language.

## Default Layers

- Unit: language-native tool
- Command: invoke CLI with representative inputs
- Golden output: when output stability matters
- Cross-platform: when supported shells or OSes differ

## Required Spec Fields

- command contract
- args/options
- stdin/stdout/stderr behavior
- exit codes
- filesystem safety rules

