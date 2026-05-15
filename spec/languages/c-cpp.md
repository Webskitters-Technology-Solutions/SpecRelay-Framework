# Language Profile: C/C++

## Tier

Tier 3: custom profile required.

## Applies To

Systems software, embedded systems, native libraries, desktop apps, games, and performance-sensitive components.

## Required Customization

Declare in `spec/project-profile.md`:

- compiler
- build system
- target platform
- language standard
- test framework
- sanitizer strategy
- memory safety expectations

## Common Tools

- CMake
- Make
- Ninja
- GCC
- Clang
- MSVC
- GoogleTest
- Catch2
- doctest

## Agent Cautions

- Do not change memory ownership rules without a spec.
- Treat undefined behavior, threading, and ABI compatibility as high risk.
- Prefer existing build and formatting conventions.
- Use sanitizers when the project supports them.

