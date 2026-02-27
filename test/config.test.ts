import { describe, expect, it } from "vitest";
import { loadConfig } from "../src/config";

describe("loadConfig", () => {
  it("uses defaults when env vars are not set", () => {
    const config = loadConfig({} as NodeJS.ProcessEnv);

    expect(config.nodeEnv).toBe("development");
    expect(config.greetTarget).toBe("Qognic");
  });

  it("uses provided env vars", () => {
    const config = loadConfig({
      NODE_ENV: "test",
      GREET_TARGET: "Team",
    } as NodeJS.ProcessEnv);

    expect(config.nodeEnv).toBe("test");
    expect(config.greetTarget).toBe("Team");
  });

  it("throws for invalid NODE_ENV", () => {
    expect(() => {
      loadConfig({ NODE_ENV: "invalid" } as NodeJS.ProcessEnv);
    }).toThrow("NODE_ENV must be one of: development, test, production");
  });
});
