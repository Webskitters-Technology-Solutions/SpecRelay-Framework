# Platform Profile: Desktop App

## Applies To

Native desktop apps and cross-platform desktop apps such as Electron, Tauri, Qt, .NET desktop, and Swift macOS apps.

## Required Specs

- window and navigation model
- OS support matrix
- file system access rules
- permissions and sandboxing notes
- installation and update behavior
- crash reporting notes

## Platform Concerns

- OS integration
- file access
- offline behavior
- update flow
- window state
- accessibility
- performance
- security and permissions

## Testing Layers

- unit
- integration
- UI automation when practical
- installer/update smoke tests
- manual OS compatibility checks

## Common Tools

- Playwright for Electron
- XCTest for macOS
- WinAppDriver
- language-native test tools

