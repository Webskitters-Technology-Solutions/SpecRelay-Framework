#!/usr/bin/env node

const readline = require("readline");
const { selectExecutor, createHandoffPacket } = require("./router");

const tools = [
  {
    name: "select_executor",
    description: "Select the cheapest capable executor for a SpecRelay task.",
    inputSchema: {
      type: "object",
      properties: {
        taskType: { type: "string" },
        taskSize: { type: "string" },
        maxCostTier: { type: "string" },
        premiumAllowed: { type: "boolean" },
        requiresVision: { type: "boolean" },
        requiresArchitecture: { type: "boolean" },
        requiresSecurity: { type: "boolean" },
        requiresBrowserVerification: { type: "boolean" }
      }
    }
  },
  {
    name: "create_handoff_packet",
    description: "Create a bounded handoff packet for cross-model fallback or execution.",
    inputSchema: {
      type: "object",
      properties: {
        taskName: { type: "string" },
        goal: { type: "string" },
        contextFilesToRead: { type: "array", items: { type: "string" } },
        filesInScope: { type: "array", items: { type: "string" } }
      }
    }
  }
];

function respond(id, result) {
  process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id, result })}\n`);
}

function error(id, code, message) {
  process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id, error: { code, message } })}\n`);
}

function handle(message) {
  if (message.method === "initialize") {
    respond(message.id, {
      protocolVersion: "2024-11-05",
      serverInfo: { name: "specrelay-cost-router", version: "0.1.0" },
      capabilities: { tools: {} }
    });
    return;
  }

  if (message.method === "tools/list") {
    respond(message.id, { tools });
    return;
  }

  if (message.method === "tools/call") {
    const { name, arguments: args = {} } = message.params || {};
    if (name === "select_executor") {
      respond(message.id, {
        content: [{ type: "text", text: JSON.stringify(selectExecutor(args), null, 2) }]
      });
      return;
    }
    if (name === "create_handoff_packet") {
      respond(message.id, {
        content: [{ type: "text", text: JSON.stringify(createHandoffPacket(args), null, 2) }]
      });
      return;
    }
    error(message.id, -32601, `Unknown tool: ${name}`);
    return;
  }

  error(message.id, -32601, `Unknown method: ${message.method}`);
}

const rl = readline.createInterface({ input: process.stdin });
rl.on("line", (line) => {
  if (!line.trim()) return;
  try {
    handle(JSON.parse(line));
  } catch (err) {
    error(null, -32700, err.message);
  }
});

