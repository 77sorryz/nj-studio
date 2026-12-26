import {Config} from "@remotion/cli/config";
import {resolve} from "node:path";
Config.overrideWebpackConfig(config => ({
  ...config,
  resolve: {...config.resolve, modules:[resolve("node_modules"), ...(config.resolve?.modules ?? ["node_modules"])]},
}));
if (process.env.NJ_STUDIO_BROWSER) Config.setBrowserExecutable(process.env.NJ_STUDIO_BROWSER);
