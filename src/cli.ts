#!/usr/bin/env node

import { loadConfig } from "./config";
import { greet } from "./greet";

function printHelp(log: (message: string) => void): void {
  log("Usage: qognic [name] [--name <value>] [--help]");
}

export function parseCliTarget(args: string[], fallback: string): string {
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];

    if (arg === "--name") {
      const nextValue = args[index + 1];
      if (nextValue && !nextValue.startsWith("--")) {
        return nextValue.trim() || fallback;
      }
      return fallback;
    }

    if (arg.startsWith("--name=")) {
      const flagValue = arg.slice("--name=".length).trim();
      return flagValue || fallback;
    }

    if (!arg.startsWith("--")) {
      return arg.trim() || fallback;
    }
  }

  return fallback;
}

export function runCli(
  args: string[] = process.argv.slice(2),
  log: (message: string) => void = console.log,
): number {
  if (args.includes("--help") || args.includes("-h")) {
    printHelp(log);
    return 0;
  }

  const config = loadConfig();
  const target = parseCliTarget(args, config.greetTarget);

  log(greet(target));
  return 0;
}

if (require.main === module) {
  process.exitCode = runCli();
}
