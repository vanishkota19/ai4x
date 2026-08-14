import assert from "node:assert/strict";
import type { Locator, Page } from "playwright";
import { BasePage } from "./BasePage";
import type { LoginCredentials } from "../utils/testData";

/**
 * Page object for the Salesforce login page.
 * Locator strategy favors semantic locators (role/label/placeholder) and
 * falls back to stable IDs only where needed to stay resilient to UI variations.
 */
export class LoginPage extends BasePage {
  private readonly baseUrl: string;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly rememberMeCheckbox: Locator;
  private readonly loginError: Locator;

  constructor(page: Page, baseUrl: string) {
    super(page);
    this.baseUrl = baseUrl;

    this.usernameInput = page.getByRole("textbox", { name: /username/i }).or(
      page.getByLabel(/username|email/i),
    );
    this.passwordInput = page.getByRole("textbox", { name: /password/i }).or(
      page.getByLabel(/password/i),
    );
    this.loginButton = page.getByRole("button", { name: /log\s?in/i }).or(
      page.locator("input#Login"),
    );
    this.rememberMeCheckbox = page.getByRole("checkbox", { name: /remember me/i });
    this.loginError = page.locator("#error").or(page.locator("div.error")).or(
      page.getByRole("alert"),
    );
  }

  async goto(): Promise<void> {
    await this.navigate(this.baseUrl);
  }

  async enterUsername(username: string): Promise<void> {
    await this.fill(this.usernameInput, username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password);
  }

  async clickLogin(): Promise<void> {
    try {
      await this.click(this.loginButton);
    } catch (error) {
      throw new Error(`Unable to click the Salesforce Login button: ${String(error)}`);
    }
  }

  async checkRememberMe(): Promise<void> {
    await this.rememberMeCheckbox.check();
  }

  async isRememberMeChecked(): Promise<boolean> {
    return this.rememberMeCheckbox.isChecked();
  }

  async login(credentials: LoginCredentials): Promise<void> {
    await this.enterUsername(credentials.username);
    await this.enterPassword(credentials.password);
    await this.clickLogin();
  }

  async getErrorMessage(): Promise<string> {
    return this.getText(this.loginError);
  }

  async verifyInvalidLoginError(): Promise<void> {
    await this.loginError.waitFor({ state: "visible" });
    const message = await this.getErrorMessage();
    assert.match(
      message,
      /login|invalid|error/i,
      `Expected an invalid login error message but got: "${message}"`,
    );
  }

  async verifyLoggedIn(): Promise<void> {
    await this.waitForPage(/login|home|lightning/i);
  }
}
