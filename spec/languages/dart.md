# Language Profile: Dart

## Tier

Tier 1: fully profiled.

## Applies To

Flutter mobile apps, Flutter web apps, Dart CLIs, and Dart packages.

## Common Package Manager

- pub

## Common Commands

- Install: `flutter pub get` or `dart pub get`
- Analyze: `flutter analyze` or `dart analyze`
- Test: `flutter test` or `dart test`
- Build: `flutter build <target>`
- Format: `dart format .`

Project specs should choose exact commands.

## Common Test Tools

- flutter_test
- test
- integration_test
- mocktail
- Mockito

## Common Source Layouts

- `lib/`
- `test/`
- `integration_test/`
- `android/`
- `ios/`
- `web/`

## Agent Cautions

- Check platform-specific folders before changing native behavior.
- Preserve state management conventions.
- Run analyzer when available.
- Treat permissions, deep links, and app store metadata as approval-gated.

