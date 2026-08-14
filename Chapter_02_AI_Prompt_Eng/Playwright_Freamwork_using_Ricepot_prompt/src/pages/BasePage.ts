import type { Locator, Page } from "playwright";

/**
 * Base page object providing common, genuinely reusable UI interactions.
 * Playwright's auto-waiting handles synchronization; no arbitrary waits here.
 */
export abstract class BasePage {
  protected readonly page: Page;

  protected constructor(page: Page) {
    this.page = page;
  }

  async navigate(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: "domcontentloaded" });
  }

  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  async getText(locator: Locator): Promise<string> {
    return (await locator.innerText()).trim();
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  async waitForPage(urlPattern: string | RegExp): Promise<void> {
    await this.page.waitForURL(urlPattern);
  }

  async screenshot(name: string): Promise<Buffer> {
    return this.page.screenshot({ path: `allure-results/${name}.png` });
  }

  async validateUrl(expected: string | RegExp): Promise<void> {
    await this.page.waitForURL(expected);
  }
}
