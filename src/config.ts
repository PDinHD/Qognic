import "dotenv/config";

type NodeEnvironment = "development" | "test" | "production";

export interface AppConfig {
  nodeEnv: NodeEnvironment;
  greetTarget: string;
}

function parseNodeEnv(value: string | undefined): NodeEnvironment {
  if (!value) {
    return "development";
  }

  if (value === "development" || value === "test" || value === "production") {
    return value;
  }

  throw new Error("NODE_ENV must be one of: development, test, production");
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const nodeEnv = parseNodeEnv(env.NODE_ENV);
  const greetTarget = env.GREET_TARGET?.trim() || "Qognic";

  return {
    nodeEnv,
    greetTarget,
  };
}
