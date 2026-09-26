#!/usr/bin/env node

/**
 * Run a command with `.grok/app-env.json` merged into its environment.
 *
 * This wrapper is used by the dev, build and preview scripts.
 * It makes sure VITE_ environment variables from .grok/app-env.json
 * are available before Vite starts.
 */

import { spawn } from "node:child_process";
import { readFileSync, realpathSync } from "node:fs";
import { constants as osConstants } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const APP_ENV_REL_PATH = ".grok/app-env.json";

const VITE_PREFIX = "VITE_";

/**
 * Parse the app environment file.
 * Only VITE_ prefixed string values are accepted.
 */
export function parseAppEnv(text) {
  let parsed;

  try {
    parsed = JSON.parse(text);
  } catch {
    return {};
  }

  if (
    parsed === null ||
    typeof parsed !== "object" ||
    Array.isArray(parsed)
  ) {
    return {};
  }

  const env = {};

  for (const [key, value] of Object.entries(parsed)) {
    if (!key.startsWith(VITE_PREFIX)) continue;
    if (typeof value !== "string") continue;

    env[key] = value;
  }

  return env;
}

/**
 * Read the workspace app environment.
 */
export function readAppEnv(root) {
  try {
    return parseAppEnv(
      readFileSync(join(root, APP_ENV_REL_PATH), "utf8")
    );
  } catch {
    return {};
  }
}

/**
 * Merge app environment with the current process environment.
 * Existing process environment values take priority.
 */
export function mergeAppEnv(appEnv, processEnv) {
  return {
    ...appEnv,
    ...processEnv,
  };
}

/**
 * Convert child process exit information into an exit status.
 */
export function exitStatusFromChild(code, signal) {
  if (signal) {
    const signo = osConstants.signals[signal];

    return 128 + (typeof signo === "number" ? signo : 1);
  }

  return code ?? 1;
}

/**
 * Get the project root.
 */
export function projectRoot() {
  return dirname(
    dirname(fileURLToPath(import.meta.url))
  );
}

/**
 * Check whether this file is being executed directly.
 */
export function isMainModule(moduleUrl) {
  const entry = process.argv[1];

  if (!entry) return false;

  try {
    return realpathSync(entry) === fileURLToPath(moduleUrl);
  } catch {
    return false;
  }
}

/**
 * Resolve commands correctly on Windows.
 *
 * npm installs executable commands such as Vite as:
 *
 * node_modules/.bin/vite.cmd
 *
 * Windows child_process.spawn() may not automatically resolve
 * "vite" in this custom wrapper, so we explicitly use "vite.cmd".
 */
function resolveCommand(command) {
  if (process.platform === "win32" && command === "vite") {
    return "vite.cmd";
  }

  return command;
}

/**
 * Start the requested command.
 */
function main(argv) {
  const [command, ...args] = argv;

  if (!command) {
    console.error(
      "usage: node scripts/with-app-env.mjs <command> [args...]"
    );

    process.exit(2);
  }

  const root = projectRoot();

  const env = mergeAppEnv(
    readAppEnv(root),
    process.env
  );

let resolvedCommand = command;
let resolvedArgs = args;

if (process.platform === "win32" && command === "vite") {
  resolvedCommand = process.execPath;
  resolvedArgs = [
    join(root, "node_modules", "vite", "bin", "vite.js"),
    ...args,
  ];
}

const child = spawn(
  resolvedCommand,
  resolvedArgs,
  {
    stdio: "inherit",
    env,
    cwd: root,
    shell: false,
  }
);

  // Forward termination signals to the child process.
  for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
    process.on(signal, () => {
      if (!child.killed) {
        child.kill(signal);
      }
    });
  }

  child.on("error", (err) => {
    console.error(
      `[with-app-env] failed to run ${command}:`,
      err?.message || err
    );

    process.exit(127);
  });

  child.on("exit", (code, signal) => {
    process.exit(
      exitStatusFromChild(code, signal)
    );
  });
}

if (isMainModule(import.meta.url)) {
  main(process.argv.slice(2));
}