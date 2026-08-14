import { setWorldConstructor, World } from "@cucumber/cucumber";
import type { Browser, BrowserContext, Page } from "playwright";
import type { TestConfig } from "../config/environment";
import type { LoginTestData } from "../utils/testData";
import { logger } from "../utils/logger";
import type { LoginPage } from "../pages/LoginPage";

/**
 * Custom World scoped to each scenario. Holds per-scenario browser context,
 * page, page objects, and environment/test data - no global mutable state.
 */
export class TestContext extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  loginPage!: LoginPage;
  config!: TestConfig;
  testData!: LoginTestData;
  readonly logger = logger;
}

setWorldConstructor(TestContext);
