#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const root = process.cwd();
const failures = [];
const allowedTaskSizes = new Set(["tiny", "small", "medium", "large", "program"]);
const allowedCostTiers = new Set(["Free", "Low", "Medium", "High"]);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return full.endsWith(".md") ? [full] : [];
  });
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function rel(file) {
  return path.relative(root, file);
}

function fail(file, message) {
  failures.push(`${rel(file)}: ${message}`);
}

function failPath(displayPath, message) {
  failures.push(`${displayPath}: ${message}`);
}

function hasSection(text, title) {
  return new RegExp(`^##\\s+${title}\\s*$`, "im").test(text);
}

function sectionText(text, title) {
  const match = text.match(new RegExp(`^##\\s+${title}\\s*$(.*?)(?=^##\\s+|\\z)`, "ims"));
  return match ? match[1].trim() : "";
}

function lintFeatureSpec(file) {
  const text = read(file);
  const status = sectionText(text, "Status");
  const isReady = /^Ready\s*$/im.test(status);
  const sourceReferences = sectionText(text, "Source References");
  const requirements = sectionText(text, "Requirements");
  const acceptance = sectionText(text, "Acceptance Criteria");
  const openQuestions = sectionText(text, "Open Questions");

  if (!hasSection(text, "Status") || !status) fail(file, "missing Status section");
  if (!hasSection(text, "Goal") || !sectionText(text, "Goal")) fail(file, "missing Goal section");
  if (!hasSection(text, "Acceptance Criteria") || !/- \[[ xX]\]/.test(acceptance)) {
    fail(file, "missing checkbox acceptance criteria");
  }
  if (!hasSection(text, "Testing Notes") || !sectionText(text, "Testing Notes")) {
    fail(file, "missing Testing Notes section");
  }
  if (isReady && openQuestions && !/none|n\/a/i.test(openQuestions)) {
    fail(file, "Ready spec has unresolved Open Questions");
  }
  if (/\betc\.|\bas needed\b/i.test(text)) {
    fail(file, "contains vague language such as 'etc.' or 'as needed'");
  }

  if (isReady) {
    if (!sourceReferences || !/Source:/i.test(sourceReferences)) {
      fail(file, "Ready spec missing Source References");
    }
    if (!/ID:\s*REQ-\d+/i.test(requirements)) {
      fail(file, "Ready spec requirements must include REQ IDs");
    }
    if (!/Source:/i.test(requirements)) {
      fail(file, "Ready spec requirements must include Source");
    }
    if (!/Evidence:/i.test(requirements)) {
      fail(file, "Ready spec requirements must include Evidence labels");
    }
    if (!/Confidence:/i.test(requirements)) {
      fail(file, "Ready spec requirements must include Confidence labels");
    }
    if (/Confidence:\s*Low/i.test(requirements)) {
      fail(file, "Ready spec contains Confidence: Low");
    }
    if (/Evidence:\s*Assumption/i.test(requirements)) {
      fail(file, "Ready spec contains Evidence: Assumption");
    }
    if (/Evidence:\s*Question/i.test(requirements)) {
      fail(file, "Ready spec contains Evidence: Question");
    }
    if (/- \[[ xX]\](?!.*maps to REQ-\d+)/.test(acceptance)) {
      fail(file, "Ready spec acceptance criteria must map to REQ IDs");
    }
  }
}

function lintIndexCoverage(featureDir) {
  const indexFile = path.join(featureDir, "index.md");
  if (!fs.existsSync(indexFile)) {
    failures.push(`${path.relative(root, featureDir)}: missing feature index.md`);
    return;
  }

  const index = read(indexFile);
  const specs = fs
    .readdirSync(featureDir)
    .filter((name) => name.endsWith(".md"))
    .filter((name) => !["README.md", "index.md"].includes(name))
    .filter((name) => !name.startsWith("template-"));

  for (const spec of specs) {
    if (!index.includes(spec)) fail(indexFile, `missing feature index entry for ${spec}`);
  }
}

function lintMarkdownLinks(file) {
  const text = read(file);
  const linkPattern = /\[[^\]]+\]\(([^)]+)\)/g;
  let match;
  while ((match = linkPattern.exec(text))) {
    const target = match[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    if (target.includes("<") || target.includes(">")) continue;
    const cleanTarget = target.split("#")[0];
    if (!cleanTarget) continue;
    const resolved = path.resolve(path.dirname(file), cleanTarget);
    if (!fs.existsSync(resolved)) fail(file, `broken local link: ${target}`);
  }
}

function readJson(file) {
  try {
    return JSON.parse(read(file));
  } catch (error) {
    fail(file, `invalid JSON: ${error.message}`);
    return null;
  }
}

function assertExistingPath(configFile, value, label) {
  if (!value || typeof value !== "string") {
    fail(configFile, `missing ${label}`);
    return;
  }
  const resolved = path.resolve(root, value);
  if (!fs.existsSync(resolved)) fail(configFile, `${label} does not exist: ${value}`);
}

function profilePath(type, value) {
  const map = {
    platform: path.join("spec", "platforms", `${value}.md`),
    language: path.join("spec", "languages", `${value}.md`),
    testingProfile: path.join("spec", "testing", "profiles", `${value}.md`),
    deliveryProfile: path.join("spec", "delivery", `${value}.md`)
  };
  return map[type];
}

function lintConfig() {
  const configFile = path.join(root, "specrelay.config.json");
  if (!fs.existsSync(configFile)) {
    failPath("specrelay.config.json", "missing framework config");
    return;
  }

  const config = readJson(configFile);
  if (!config) return;

  if (!config.frameworkVersion) fail(configFile, "missing frameworkVersion");
  if (!config.profile) fail(configFile, "missing profile block");

  const profile = config.profile || {};
  assertExistingPath(configFile, profile.projectProfile, "profile.projectProfile");

  for (const key of ["platform", "language", "testingProfile", "deliveryProfile"]) {
    const value = profile[key];
    if (!value) {
      fail(configFile, `missing profile.${key}`);
      continue;
    }
    assertExistingPath(configFile, profilePath(key, value), `profile.${key}`);
  }

  for (const [key, value] of Object.entries(config.paths || {})) {
    assertExistingPath(configFile, value, `paths.${key}`);
  }

  for (const [key, value] of Object.entries(config.schemas || {})) {
    assertExistingPath(configFile, value, `schemas.${key}`);
  }

  const defaultTaskSize = config.tokenBudget && config.tokenBudget.defaultTaskSize;
  if (defaultTaskSize && !allowedTaskSizes.has(defaultTaskSize)) {
    fail(configFile, `invalid tokenBudget.defaultTaskSize: ${defaultTaskSize}`);
  }

  for (const gate of [
    "requireSpecLint",
    "requireHumanApprovalForReady",
    "requireSecurityReviewForSensitiveChanges",
    "requireVerificationEvidence"
  ]) {
    if (typeof (config.qualityGates || {})[gate] !== "boolean") {
      fail(configFile, `qualityGates.${gate} must be boolean`);
    }
  }

  for (const rule of [
    "requireSourcesForRequirements",
    "requireEvidenceLabels",
    "requireConfidenceLabels",
    "blockLowConfidenceReadySpecs",
    "blockUnapprovedAssumptions",
    "requireAcceptanceCriteriaTraceability"
  ]) {
    if (typeof (config.antiHallucination || {})[rule] !== "boolean") {
      fail(configFile, `antiHallucination.${rule} must be boolean`);
    }
  }

  const cost = config.costOptimization || {};
  for (const rule of [
    "enabled",
    "preferDeterministicTools",
    "requireReasonForPremiumExecutor",
    "requireEscalationLogForFallback"
  ]) {
    if (typeof cost[rule] !== "boolean") {
      fail(configFile, `costOptimization.${rule} must be boolean`);
    }
  }
  if (cost.maxDefaultCostTier && !allowedCostTiers.has(cost.maxDefaultCostTier)) {
    fail(configFile, `invalid costOptimization.maxDefaultCostTier: ${cost.maxDefaultCostTier}`);
  }
  if (!Array.isArray(cost.executorOrder) || cost.executorOrder.length === 0) {
    fail(configFile, "costOptimization.executorOrder must be a non-empty array");
  }
  if (!Array.isArray(cost.premiumCostTiers)) {
    fail(configFile, "costOptimization.premiumCostTiers must be an array");
  } else {
    for (const tier of cost.premiumCostTiers) {
      if (!allowedCostTiers.has(tier)) fail(configFile, `invalid premium cost tier: ${tier}`);
    }
  }
}

const featureDirs = [
  path.join(root, "spec", "features"),
  ...walk(path.join(root, "examples"))
    .filter((file) => file.endsWith(path.join("spec", "features", "index.md")))
    .map((file) => path.dirname(file)),
];

lintConfig();

for (const featureDir of featureDirs) {
  lintIndexCoverage(featureDir);
  for (const file of fs.readdirSync(featureDir).filter((name) => name.endsWith(".md"))) {
    if (["README.md", "index.md"].includes(file) || file.startsWith("template-")) continue;
    lintFeatureSpec(path.join(featureDir, file));
  }
}

for (const file of walk(root)) {
  if (file.includes(`${path.sep}node_modules${path.sep}`)) continue;
  lintMarkdownLinks(file);
}

if (failures.length) {
  console.error("SpecRelay Framework lint failed:\n");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("SpecRelay Framework lint passed.");
