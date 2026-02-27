import { describe, expect, it, vi } from "vitest";
import { parseCliTarget, runCli } from "../src/cli";

describe("parseCliTarget", () => {
  it("uses fallback when no args are provided", () => {
    expect(parseCliTarget([], "Qognic")).toBe("Qognic");
  });

  it("uses positional name", () => {
    expect(parseCliTarget(["Team"], "Qognic")).toBe("Team");
  });

  it("uses --name value", () => {
    expect(parseCliTarget(["--name", "Friends"], "Qognic")).toBe("Friends");
  });

  it("uses --name=value", () => {
    expect(parseCliTarget(["--name=World"], "Qognic")).toBe("World");
  });
});

describe("runCli", () => {
  it("prints help and exits 0", () => {
    const log = vi.fn<(message: string) => void>();

    const code = runCli(["--help"], log);

    expect(code).toBe(0);
    expect(log).toHaveBeenCalledWith(
      "Usage: qognic [name] [--name <value>] [--help]",
    );
  });
});
