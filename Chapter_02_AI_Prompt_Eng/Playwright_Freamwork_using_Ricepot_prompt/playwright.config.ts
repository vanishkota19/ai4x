/**
 * Reference configuration kept for IDE tooling and documentation.
 *
 * The actual test runner is Cucumber.js (see package.json scripts and
 * cucumber.config.ts); Playwright is used here as a browser automation
 * library via its Node API, not through its own test runner.
 */
const playwrightConfig = {
  testDir: "./features",
  timeout: 30000,
  workers: 4,
  retries: 0,
  use: {
    headless: true,
    trace: "retain-on-failure",
  },
};

export default playwrightConfig;
