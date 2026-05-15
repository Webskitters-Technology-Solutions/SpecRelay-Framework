# Language Profile: C# / .NET

## Tier

Tier 2: supported by generic profile.

## Applies To

ASP.NET APIs, web apps, desktop apps, services, Unity, and .NET MAUI apps.

## Common Commands

- Restore: `dotnet restore`
- Build: `dotnet build`
- Test: `dotnet test`
- Format: `dotnet format`

## Common Test Tools

- xUnit
- NUnit
- MSTest
- FluentAssertions
- Playwright for .NET

## Common Source Layouts

- `src/`
- `tests/`
- `.sln`
- `.csproj`

## Agent Cautions

- Preserve solution and project references.
- Check target frameworks before changing dependencies.
- Treat public API and serialization contracts as compatibility-sensitive.
- For MAUI or desktop, check platform-specific folders.

