#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const frameworkRoot = path.resolve(__dirname, "..");
const cwd = process.cwd();

function usage() {
  console.log(`SpecRelay Framework CLI

Usage:
  specrelay help
  specrelay init --blueprint <name> [--target <dir>] [--force]
  specrelay lint
  specrelay validate
  specrelay doctor
  specrelay new-feature <name> [--target <dir>]
  specrelay new-task <name> [--target <dir>]

Blueprints:
  web-saas
  mobile-flutter
  mobile-react-native
  api-service
  cli-tool
  fullstack-app
`);
}

function option(name, fallback = null) {
  const index = process.argv.indexOf(name);
  if (index === -1) return fallback;
  return process.argv[index + 1] || fallback;
}

function hasFlag(name) {
  return process.argv.includes(name);
}

function slugify(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function titleCase(value) {
  return String(value)
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyRecursive(source, target, options = {}) {
  const stat = fs.statSync(source);
  if (stat.isDirectory()) {
    ensureDir(target);
    for (const entry of fs.readdirSync(source)) {
      copyRecursive(path.join(source, entry), path.join(target, entry), options);
    }
    return;
  }

  if (fs.existsSync(target) && !options.force) return;
  ensureDir(path.dirname(target));
  fs.copyFileSync(source, target);
}

function appendIfMissing(file, text, needle) {
  const current = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  if (current.includes(needle)) return;
  fs.appendFileSync(file, `${current.endsWith("\n") ? "" : "\n"}${text}`);
}

function run(command, args, workdir = cwd) {
  const result = spawnSync(command, args, {
    cwd: workdir,
    stdio: "inherit",
    shell: process.platform === "win32"
  });
  return result.status || 0;
}

function lint() {
  return run(process.execPath, [path.join(frameworkRoot, "scripts", "spec-lint.js")], cwd);
}

function validateJson() {
  const files = [
    "specrelay.config.json",
    ...fs.readdirSync(path.join(cwd, "schemas")).filter((name) => name.endsWith(".json")).map((name) => path.join("schemas", name))
  ];

  for (const file of files) {
    JSON.parse(fs.readFileSync(path.join(cwd, file), "utf8"));
  }

  console.log("JSON config and schemas passed.");
}

function validate() {
  const lintStatus = lint();
  if (lintStatus !== 0) return lintStatus;
  try {
    validateJson();
  } catch (error) {
    console.error(`Validation failed: ${error.message}`);
    return 1;
  }
  return 0;
}

function init() {
  const blueprint = option("--blueprint");
  const target = path.resolve(cwd, option("--target", "."));
  const force = hasFlag("--force");

  if (!blueprint) {
    console.error("Missing --blueprint <name>.");
    return 1;
  }

  const blueprintDir = path.join(frameworkRoot, "blueprints", blueprint);
  if (!fs.existsSync(blueprintDir)) {
    console.error(`Unknown blueprint: ${blueprint}`);
    return 1;
  }

  for (const item of ["AGENTS.md", "FRD", "spec", "specrelay.config.json"]) {
    copyRecursive(path.join(frameworkRoot, item), path.join(target, item), { force });
  }

  copyRecursive(path.join(frameworkRoot, "scripts", "spec-lint.js"), path.join(target, "scripts", "spec-lint.js"), { force });
  copyRecursive(path.join(frameworkRoot, "schemas"), path.join(target, "schemas"), { force });

  copyRecursive(path.join(blueprintDir, "project-profile.md"), path.join(target, "spec", "project-profile.md"), { force: true });
  copyRecursive(
    path.join(blueprintDir, "FRD-seed.md"),
    path.join(target, "FRD", "requirements", `${blueprint}-frd-seed.md`),
    { force }
  );

  const packageFile = path.join(target, "package.json");
  if (!fs.existsSync(packageFile)) {
    fs.writeFileSync(
      packageFile,
      `${JSON.stringify(
        {
          scripts: {
            "spec:lint": "node scripts/spec-lint.js",
            "spec:validate": "npx specrelay-framework validate"
          }
        },
        null,
        2
      )}\n`
    );
  }

  console.log(`Initialized SpecRelay Framework in ${target} using blueprint '${blueprint}'.`);
  return 0;
}

function newFeature() {
  const name = process.argv[3];
  if (!name || name.startsWith("--")) {
    console.error("Missing feature name.");
    return 1;
  }

  const target = path.resolve(cwd, option("--target", "."));
  const slug = slugify(name);
  const featureDir = path.join(target, "spec", "features");
  const targetFile = path.join(featureDir, `${slug}.md`);
  if (fs.existsSync(targetFile)) {
    console.error(`Feature already exists: ${targetFile}`);
    return 1;
  }

  let template = fs.readFileSync(path.join(target, "spec", "features", "template-feature.md"), "utf8");
  template = template.replace(/<feature-name>/g, titleCase(name));
  ensureDir(featureDir);
  fs.writeFileSync(targetFile, template);

  appendIfMissing(
    path.join(featureDir, "index.md"),
    `| ${titleCase(name)} | \`${slug}.md\` | Draft |  | Created by CLI. |\n`,
    `${slug}.md`
  );

  console.log(`Created feature spec: ${targetFile}`);
  return 0;
}

function newTask() {
  const name = process.argv[3];
  if (!name || name.startsWith("--")) {
    console.error("Missing task name.");
    return 1;
  }

  const target = path.resolve(cwd, option("--target", "."));
  const slug = slugify(name);
  const taskDir = path.join(target, "spec", "agents", "task-packets");
  const targetFile = path.join(taskDir, `${slug}.md`);
  if (fs.existsSync(targetFile)) {
    console.error(`Task packet already exists: ${targetFile}`);
    return 1;
  }

  let template = fs.readFileSync(path.join(target, "spec", "agents", "task-packet-template.md"), "utf8");
  template = template.replace(/<task-name>/g, titleCase(name));
  ensureDir(taskDir);
  fs.writeFileSync(targetFile, template);

  console.log(`Created task packet: ${targetFile}`);
  return 0;
}

function doctor() {
  const checks = [
    ["config", "specrelay.config.json"],
    ["agent entrypoint", "AGENTS.md"],
    ["feature index", "spec/features/index.md"],
    ["FRD manifest", "FRD/manifest.md"],
    ["MCP policy", "spec/mcp/routing-policy.md"],
    ["cost policy", "spec/mcp/cost-optimization-policy.md"]
  ];

  for (const [label, file] of checks) {
    const exists = fs.existsSync(path.join(cwd, file));
    console.log(`${exists ? "ok" : "missing"} ${label}: ${file}`);
  }

  return 0;
}

const command = process.argv[2] || "help";
const handlers = {
  help: () => {
    usage();
    return 0;
  },
  init,
  lint,
  validate,
  doctor,
  "new-feature": newFeature,
  "new-task": newTask
};

if (!handlers[command]) {
  console.error(`Unknown command: ${command}`);
  usage();
  process.exit(1);
}

process.exit(handlers[command]());
