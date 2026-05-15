const costOrder = ["Free", "Low", "Medium", "High"];

const executors = [
  {
    id: "local-deterministic-tools",
    costTier: "Free",
    bestFor: ["file-search", "lint", "format", "test", "build", "browser-verification"]
  },
  {
    id: "low-cost-model",
    costTier: "Low",
    bestFor: ["small-doc-update", "boilerplate", "simple-refactor", "frd-ingestion"]
  },
  {
    id: "mid-tier-coding-model",
    costTier: "Medium",
    bestFor: ["feature-implementation", "api-feature", "ui-feature", "test-authoring"]
  },
  {
    id: "vision-design-model",
    costTier: "Medium",
    bestFor: ["figma-to-html", "wireframe-interpretation", "visual-review"]
  },
  {
    id: "premium-reasoning-model",
    costTier: "High",
    bestFor: ["architecture", "security-review", "ambiguous-planning", "complex-debugging"]
  }
];

function costAllowed(executorCost, maxCostTier) {
  return costOrder.indexOf(executorCost) <= costOrder.indexOf(maxCostTier || "Low");
}

function classifyRequiredCapability(args) {
  if (args.requiresVision) return "figma-to-html";
  if (args.requiresSecurity) return "security-review";
  if (args.requiresArchitecture) return "architecture";
  if (args.requiresBrowserVerification) return "browser-verification";
  return args.taskType || "small-doc-update";
}

function selectExecutor(args = {}) {
  const capability = classifyRequiredCapability(args);
  const maxCostTier = args.maxCostTier || (args.taskSize === "tiny" ? "Low" : "Medium");
  const premiumAllowed = Boolean(args.premiumAllowed);

  const candidates = executors
    .filter((executor) => executor.bestFor.includes(capability))
    .filter((executor) => costAllowed(executor.costTier, maxCostTier) || (premiumAllowed && executor.costTier === "High"))
    .sort((a, b) => costOrder.indexOf(a.costTier) - costOrder.indexOf(b.costTier));

  const selected = candidates[0] || executors.find((executor) => executor.id === "low-cost-model");

  return {
    selectedExecutor: selected.id,
    costTier: selected.costTier,
    capability,
    reason: `Selected cheapest capable executor for ${capability}.`,
    escalationRequired: selected.costTier === "High",
    fallbackExecutor: selected.id === "local-deterministic-tools" ? "low-cost-model" : "mid-tier-coding-model"
  };
}

function createHandoffPacket(args = {}) {
  return {
    title: `Handoff Packet: ${args.taskName || "Unnamed Task"}`,
    goal: args.goal || "",
    currentState: args.currentState || "",
    contextFilesToRead: args.contextFilesToRead || [],
    filesInScope: args.filesInScope || [],
    filesOutOfScope: args.filesOutOfScope || [],
    factsVerified: args.factsVerified || [],
    assumptions: args.assumptions || [],
    inferences: args.inferences || [],
    changedFiles: args.changedFiles || [],
    remainingWork: args.remainingWork || [],
    verificationRequired: args.verificationRequired || [],
    costAndTokenBudget: args.costAndTokenBudget || {},
    stopConditions: args.stopConditions || ["verification failure", "cost budget exceeded", "missing evidence"],
    outputRequired: args.outputRequired || ["summary", "changed files", "verification", "risks"]
  };
}

module.exports = {
  executors,
  selectExecutor,
  createHandoffPacket
};

