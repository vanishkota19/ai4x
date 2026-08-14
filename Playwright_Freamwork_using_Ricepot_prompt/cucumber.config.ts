import * as os from "node:os";
import * as process from "node:process";
import type { IConfiguration } from "@cucumber/cucumber/api";

const config: Partial<IConfiguration> = {
  import: ["features/**/*.ts", "src/**/*.ts"],
  format: ["allure-cucumberjs/reporter"],
  formatOptions: {
    resultsDir: "allure-results",
    environmentInfo: {
      os_platform: os.platform(),
      os_release: os.release(),
      node_version: process.version,
      browser: process.env.BROWSER ?? "chromium",
      environment: process.env.ENV ?? "qa",
    },
  },
  publishQuiet: true,
};

export default config;
