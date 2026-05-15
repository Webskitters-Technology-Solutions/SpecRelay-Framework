# Language Profile: PHP

## Tier

Tier 2: supported by generic profile.

## Applies To

Laravel, Symfony, WordPress, APIs, web apps, and legacy PHP systems.

## Common Package Manager

- Composer

## Common Commands

- Install: `composer install`
- Test: `vendor/bin/phpunit`
- Static analysis: `vendor/bin/phpstan` or `vendor/bin/psalm`
- Format: project-specific

## Common Test Tools

- PHPUnit
- Pest
- Laravel test tools
- Behat

## Common Source Layouts

- `app/`
- `src/`
- `tests/`
- `routes/`
- `database/migrations/`
- `resources/views/`

## Agent Cautions

- Check framework conventions before editing.
- Treat migrations and auth behavior as approval-gated.
- Preserve dependency versions in Composer files.
- Avoid mixing legacy and modern patterns without a spec.

