// Optional helper.
// Usage: node scripts/dev-runner.js
// Runs Next playground from the /dev directory via CLI args.

const { spawn } = require("node:child_process");

const cmd = process.platform === "win32" ? "npx.cmd" : "npx";
const args = ["next", "dev", "dev", "--turbopack"];

const child = spawn(cmd, args, { stdio: "inherit" });

child.on("exit", (code) => process.exit(code ?? 0));
