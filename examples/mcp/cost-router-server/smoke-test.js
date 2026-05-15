const { selectExecutor, createHandoffPacket } = require("./router");

const tiny = selectExecutor({
  taskType: "small-doc-update",
  taskSize: "tiny",
  maxCostTier: "Low"
});

if (tiny.costTier !== "Low") {
  throw new Error(`Expected Low cost executor, got ${tiny.costTier}`);
}

const architecture = selectExecutor({
  taskType: "architecture",
  requiresArchitecture: true,
  maxCostTier: "High",
  premiumAllowed: true
});

if (architecture.selectedExecutor !== "premium-reasoning-model") {
  throw new Error(`Expected premium reasoning executor, got ${architecture.selectedExecutor}`);
}

const handoff = createHandoffPacket({
  taskName: "Continue Feature",
  goal: "Finish implementation",
  contextFilesToRead: ["spec/features/example.md"]
});

if (!handoff.contextFilesToRead.includes("spec/features/example.md")) {
  throw new Error("Handoff packet missing context file");
}

console.log("cost-router smoke test passed");

