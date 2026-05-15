# Testing Profiles

Testing profiles define default verification tools by platform and language.

Project-specific specs may override these profiles in `spec/project-profile.md`.

## Profiles

| Profile | File |
|---|---|
| Web JavaScript / TypeScript | `web-js.md` |
| Mobile React Native | `mobile-react-native.md` |
| Mobile Flutter | `mobile-flutter.md` |
| iOS Swift | `ios-swift.md` |
| Android Java / Kotlin | `android-java-kotlin.md` |
| Backend Python | `backend-python.md` |
| Backend Java / Kotlin | `backend-java-kotlin.md` |
| API Service Generic | `api-service.md` |
| CLI Generic | `cli-generic.md` |
| Custom | `custom.md` |

## Rule

Agents should use the testing profile named in `spec/project-profile.md`.

