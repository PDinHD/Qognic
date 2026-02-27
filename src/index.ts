import { loadConfig } from "./config";
import { greet } from "./greet";

const config = loadConfig();

console.log(greet(config.greetTarget));
