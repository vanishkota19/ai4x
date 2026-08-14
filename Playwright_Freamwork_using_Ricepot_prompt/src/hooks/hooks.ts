import { After, AfterAll, Before, BeforeAll, Status } from "@cucumber/cucumber";
import { chromium, firefox, webkit, type Browser, type BrowserContext, type Page } from "playwright";
import * as allure from "allure-js-commons";
import { ContentType } from "allure-js-commons";
import { getConfig, type TestConfig } from "../config/environment";
import { getTestData, type LoginTestData } from "../utils/testData";
import { logger } from "../utils/logger";
import { LoginPage } from "../pages/LoginPage";
import type { TestContext } from "../fixtures/testContext";

let browser: Browser | undefined;
let sharedConfig: TestConfig;
let sharedTestData: LoginTestData;

async function launchBrowser(config: TestConfig): Promise<Browser> {
  const options = { headless: config.headless };
  switch (config.browser) {
    case "firefox":
      return firefox.launch(options);
    case "webkit":
      return webkit.launch(options);
    case "chromium":
    default:
      return chromium.launch(options);
  }
}

function mapTagsToAllureLabels(tags: readonly { name: string }[]): void {
  for (const tag of tags) {
    const name = tag.name.startsWith("@") ? tag.name.slice(1) : tag.name;
    void allure.label("tag", name);
  }
}

async function attachFailureArtifacts(context: BrowserContext, page: Page): Promise<void> {
  try {
    const screenshot = await page.screenshot({ fullPage: false });
    await allure.attachment("Failure screenshot", screenshot, ContentType.PNG);
    await allure.attachment("Current URL", page.url(), ContentType.TEXT);
  } catch (error) {
    logger.warn(`Could not attach failure artifacts: ${String(error)}`);
  }

  try {
    const tracePath = `test-results/trace-${Date.now()}.zip`;
    await context.tracing.stop({ path: tracePath });
    await allure.attachmentPath("Playwright trace", tracePath, {
      contentType: "application/zip",
      fileExtension: "zip",
    });
  } catch (error) {
    logger.warn(`Could not attach Playwright trace: ${String(error)}`);
  }
}

BeforeAll(async function (): Promise<void> {
  sharedConfig = getConfig();
  sharedTestData = getTestData();
  logger.info(
    `Launching browser "${sharedConfig.browser}" (headless=${sharedConfig.headless}) for environment "${sharedConfig.environment}"`,
  );
  browser = await launchBrowser(sharedConfig);
});

Before(async function (this: TestContext, { pickle }: { pickle: { tags: readonly { name: string }[] } }): Promise<void> {
  if (!browser) {
    throw new Error("Browser was not launched in BeforeAll hook.");
  }

  const context = await browser.newContext();
  await context.tracing.start({ screenshots: true, snapshots: true });

  const page = await context.newPage();

  this.browser = browser;
  this.context = context;
  this.page = page;
  this.loginPage = new LoginPage(page, sharedConfig.baseUrl);
  this.config = sharedConfig;
  this.testData = sharedTestData;

  mapTagsToAllureLabels(pickle.tags);
});

After(async function (this: TestContext, { result }: { result?: { status: string } }): Promise<void> {
  if (result?.status === Status.FAILED && this.page && this.context) {
    await attachFailureArtifacts(this.context, this.page);
  }

  if (this.context) {
    await this.context.close();
  }
});

AfterAll(async function (): Promise<void> {
  if (browser) {
    await browser.close();
    browser = undefined;
  }
});
