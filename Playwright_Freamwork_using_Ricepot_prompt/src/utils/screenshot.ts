import type { Page } from "playwright";

/**
 * Capture a screenshot of the current page state.
 */
export async function captureScreenshot(page: Page, name: string): Promise<Buffer> {
  return page.screenshot({ path: `allure-results/${name}.png`, fullPage: false });
}

/**
 * Capture the current URL of the page.
 */
export function captureCurrentUrl(page: Page): string {
  return page.url();
}
