import { Given, When, Then } from "@cucumber/cucumber";
import type { LoginCredentials } from "../../src/utils/testData";
import type { TestContext } from "../../src/fixtures/testContext";

function resolveCredentials(
  this: TestContext,
  usernameToken: string,
  passwordToken: string,
): LoginCredentials {
  const { validUser } = this.testData;
  const username = usernameToken === "valid-username" ? validUser.username : usernameToken;
  const password = passwordToken === "valid-password" ? validUser.password : passwordToken;
  return { username, password };
}

Given("I am on the Salesforce login page", async function (this: TestContext): Promise<void> {
  await this.loginPage.goto();
});

When("I login with valid Salesforce credentials", async function (this: TestContext): Promise<void> {
  this.logger.logCredentials(
    "Using valid credentials",
    this.testData.validUser.username,
    this.testData.validUser.password,
  );
  await this.loginPage.login(this.testData.validUser);
});

When("I login with invalid Salesforce credentials", async function (this: TestContext): Promise<void> {
  this.logger.logCredentials(
    "Using invalid credentials",
    this.testData.invalidUser.username,
    this.testData.invalidUser.password,
  );
  await this.loginPage.login(this.testData.invalidUser);
});

When("I login with a blank username", async function (this: TestContext): Promise<void> {
  await this.loginPage.login({ username: "", password: this.testData.validUser.password });
});

When("I login with a blank password", async function (this: TestContext): Promise<void> {
  await this.loginPage.login({ username: this.testData.validUser.username, password: "" });
});

When("I check Remember Me", async function (this: TestContext): Promise<void> {
  await this.loginPage.checkRememberMe();
});

When(
  "I login with username {string} and password {string}",
  async function (this: TestContext, usernameToken: string, passwordToken: string): Promise<void> {
    const credentials = resolveCredentials.call(this, usernameToken, passwordToken);
    this.logger.logCredentials("Using outlined credentials", credentials.username, credentials.password);
    await this.loginPage.login(credentials);
  },
);

Then("I should be successfully logged in", async function (this: TestContext): Promise<void> {
  await this.loginPage.verifyLoggedIn();
});

Then("I should see the invalid login error message", async function (this: TestContext): Promise<void> {
  await this.loginPage.verifyInvalidLoginError();
});

Then("the Remember Me checkbox should be checked", async function (this: TestContext): Promise<void> {
  if (!(await this.loginPage.isRememberMeChecked())) {
    throw new Error("Remember Me checkbox was expected to be checked but was not.");
  }
});
