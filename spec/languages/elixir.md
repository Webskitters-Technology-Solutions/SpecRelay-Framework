# Language Profile: Elixir

## Tier

Tier 3: custom profile required.

## Applies To

Phoenix apps, APIs, background systems, real-time apps, and OTP applications.

## Required Customization

Declare:

- OTP app structure
- supervision tree expectations
- persistence layer
- test command
- formatter command
- release process

## Common Tools

- mix
- ExUnit
- Phoenix
- Ecto

## Agent Cautions

- Preserve supervision and process boundaries.
- Treat migrations and message contracts carefully.
- Avoid changing public contexts without tests.

