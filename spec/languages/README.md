# Language Profiles

Language profiles define project conventions, common commands, testing tools, and agent cautions for each language ecosystem.

The framework supports three tiers.

## Tier 1: Fully Profiled

| Language | Profile |
|---|---|
| JavaScript / TypeScript | `javascript-typescript.md` |
| Python | `python.md` |
| Java / Kotlin | `java-kotlin.md` |
| Swift | `swift.md` |
| Dart | `dart.md` |

## Tier 2: Supported By Generic Profile

| Language | Profile |
|---|---|
| Go | `go.md` |
| Rust | `rust.md` |
| PHP | `php.md` |
| C# / .NET | `csharp-dotnet.md` |
| Ruby | `ruby.md` |

## Tier 3: Custom Profile Required

| Language | Profile |
|---|---|
| C/C++ | `c-cpp.md` |
| Elixir | `elixir.md` |
| Scala | `scala.md` |
| R | `r.md` |
| Shell | `shell.md` |
| Lua | `lua.md` |
| Niche or internal languages | `custom.md` |

## Rule

Every project should declare its language profile in `spec/project-profile.md`.

