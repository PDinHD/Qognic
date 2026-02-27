import { describe, expect, it } from "vitest";
import { greet } from "../src/greet";

describe("greet", () => {
  it("returns a greeting message", () => {
    expect(greet("Qognic")).toBe("Hello, Qognic!");
  });
});
