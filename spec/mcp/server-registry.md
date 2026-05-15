# MCP Server Registry

Use this registry to list available MCP servers and their risk profile.

| Server | Tools | Best For | Auth Required | Cost Tier | Risk Level | Fallback |
|---|---|---|---|---|---|---|
| local-shell | commands, tests, lint, format | deterministic local checks | No | Free | Medium | manual |
| filesystem | read/write files | repo operations | No | Free | Medium | manual |
| git | diff, status, commit metadata | repo state | No | Free | Low | shell |
| playwright | browser tests, screenshots | web verification | No | Free | Low | manual QA |
| figma | inspect design, export assets | design extraction | Yes | Medium | Medium | screenshots/manual |
| model-router | call configured LLMs | model execution | Yes | Variable | Medium | direct provider |

## Rules

- Add real servers only when available in the project environment.
- Mark auth and cost clearly.
- Treat tools that can write external systems as approval-gated.
- Do not send private source documents to external models unless policy allows it.

