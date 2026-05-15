# Language Profile: Swift

## Tier

Tier 1: fully profiled.

## Applies To

iOS, macOS, watchOS, tvOS, Swift Package Manager libraries, and server-side Swift.

## Common Package And Build Tools

- Xcode
- Swift Package Manager
- xcodebuild

## Common Commands

- Build package: `swift build`
- Test package: `swift test`
- Xcode test: `xcodebuild test`
- Format: `swift-format` or project-specific

Project specs should choose exact commands.

## Common Test Tools

- XCTest
- XCUITest
- Swift Testing

## Common Source Layouts

- `Sources/`
- `Tests/`
- `<AppName>/`
- `<AppName>Tests/`
- `<AppName>UITests/`

## Agent Cautions

- Check target membership and Xcode project structure.
- Be careful with app lifecycle and permissions.
- Do not change bundle identifiers, entitlements, or signing without approval.
- Preserve Swift concurrency and actor isolation patterns.

