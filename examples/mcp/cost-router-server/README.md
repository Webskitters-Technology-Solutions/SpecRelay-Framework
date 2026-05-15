# Example MCP Server: Cost Router

This example exposes SpecRelay cost-aware routing as callable tools.

It is intentionally small and dependency-free so the routing logic is easy to inspect. It speaks newline-delimited JSON-RPC over stdio for local experimentation and mirrors the tool shapes a real MCP SDK server would expose.

## Tools

- `select_executor`: chooses the cheapest capable executor for a task.
- `create_handoff_packet`: creates a bounded handoff packet for fallback or cross-model execution.

## Run

```sh
node server.js
```

## Example Request

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"select_executor","arguments":{"taskType":"small-doc-update","taskSize":"tiny","requiresVision":false,"requiresArchitecture":false,"requiresSecurity":false,"maxCostTier":"Low"}}}
```

## Notes

For production MCP usage, wrap this routing logic with the official MCP SDK transport used by your host environment.

