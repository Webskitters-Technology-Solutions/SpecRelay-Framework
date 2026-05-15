# Platform Profiles

Platform profiles define how SpecRelay applies to different application types.

Use platform profiles with:

- `spec/project-profile.md`
- `spec/languages/`
- `spec/testing/profiles/`
- `spec/delivery/`

## Supported Profiles

| Platform | Profile | Use When |
|---|---|---|
| Web app | `web-app.md` | Browser-based applications |
| Mobile app | `mobile-app.md` | iOS, Android, React Native, Flutter |
| API service | `api-service.md` | Backend APIs and services |
| Desktop app | `desktop-app.md` | Native or cross-platform desktop apps |
| CLI tool | `cli-tool.md` | Command-line tools |
| Custom | `custom.md` | Platform does not fit a built-in profile |

## Rule

Every project should declare one primary platform profile in `spec/project-profile.md`.

