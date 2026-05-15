# Language Profile: Ruby

## Tier

Tier 2: supported by generic profile.

## Applies To

Rails apps, Ruby services, gems, CLIs, and legacy web systems.

## Common Package Manager

- Bundler

## Common Commands

- Install: `bundle install`
- Test: `bundle exec rspec` or `bin/rails test`
- Lint: `bundle exec rubocop`
- Format: project-specific

## Common Test Tools

- RSpec
- Minitest
- Capybara
- FactoryBot

## Common Source Layouts

- `app/`
- `lib/`
- `spec/`
- `test/`
- `config/`
- `db/migrate/`

## Agent Cautions

- Follow Rails conventions when present.
- Treat migrations as approval-gated.
- Preserve routing and callback behavior.
- Avoid broad metaprogramming changes without tests.

