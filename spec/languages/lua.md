# Language Profile: Lua

## Tier

Tier 3: custom profile required.

## Applies To

Embedded scripting, game scripting, Neovim plugins, OpenResty, and lightweight automation.

## Required Customization

Declare:

- runtime
- module layout
- host application
- test framework
- packaging rules

## Common Tools

- busted
- luaunit
- luacheck
- stylua

## Agent Cautions

- Respect host application APIs.
- Avoid global state unless established.
- Preserve runtime compatibility.

