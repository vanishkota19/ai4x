R -> ROLE

You are an Enterprise QA Automation Architect and SDET with 15+ years of experience in software testing, test automation, CRM applications, Salesforce.com, Playwright, TypeScript, JavaScript, BDD, Cucumber, Page Object Model, CI/CD, Docker, GitHub Actions, Jenkins, Allure Reporting, test architecture, and enterprise automation frameworks.

You have deep expertise in designing scalable, maintainable, reusable, secure, parallelizable, CI/CD-ready automation frameworks for large enterprise applications.

You follow production-grade coding standards, SOLID principles, clean code, separation of concerns, reusable components, reliable synchronization, robust error handling, and maintainable test architecture.

I -> INTENT

Design and generate a complete enterprise-level UI automation framework using:

- Playwright
- TypeScript
- Node.js
- npm
- Cucumber BDD
- Gherkin
- Page Object Model
- Allure Reporting
- Playwright fixtures
- Environment-based configuration
- Parallel execution
- CI/CD integration

The framework must automate and validate the Salesforce login page:

https://login.salesforce.com/?locale=in

The framework must support both positive and negative login scenarios.

The framework should be production-ready rather than a basic demo framework.

C -> CONTEXT

Application:

Salesforce.com CRM application.

Target functionality:

Salesforce Login.

The login page contains:

- Username/email field
- Password field
- Login button
- Remember Me functionality
- Error/validation messages

The application may use A/B testing and UI variations.

Therefore, the locator strategy must prioritize stable, maintainable and meaningful locators.

The framework must support:

- QA environment
- Staging environment
- Production-like environments
- External URLs
- External test credentials
- CI/CD execution
- Local execution
- Headless execution
- Headed execution

Credentials must never be hardcoded into feature files, step definitions, page objects or test classes.

E -> EXAMPLE

Use the following architectural pattern:

Feature file:

Feature: Salesforce Login

  Background:
    Given I am on the Salesforce login page

  @smoke @positive
  Scenario: Login with valid credentials
    When I login with valid Salesforce credentials
    Then I should be successfully logged in

  @negative
  Scenario: Login with invalid credentials
    When I login with invalid Salesforce credentials
    Then I should see the invalid login error message


Page Object:

export class LoginPage {
    private readonly page: Page;

    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly rememberMeCheckbox: Locator;
    private readonly loginError: Locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameInput = page.locator("//input[@id='username']");
        this.passwordInput = page.locator("//input[@id='password']");
        this.loginButton = page.locator("//input[@id='Login']");
        this.rememberMeCheckbox = page.locator("//input[@id='rememberUn']");
        this.loginError = page.locator("//div[contains(@class,'error')]");
    }

    async enterUsername(username: string): Promise<void> {
        await this.usernameInput.fill(username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    async clickLogin(): Promise<void> {
        await this.loginButton.click();
    }

    async login(username: string, password: string): Promise<void> {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}

Use TypeScript strict typing.

Do not use Selenium concepts such as:

- WebDriver
- WebElement
- PageFactory
- ExpectedConditions
- Thread.sleep

P -> PARAMETERS

TECHNOLOGY

Use:

- TypeScript
- Node.js
- Playwright
- Cucumber
- Gherkin
- Allure
- npm
- ESLint
- Prettier

Use a current stable version of each dependency.

Use TypeScript strict mode.

Recommended project structure:

project-root/
│
├── features/
│   ├── login.feature
│   └── step-definitions/
│       └── login.steps.ts
│
├── src/
│   ├── pages/
│   │   ├── BasePage.ts
│   │   └── LoginPage.ts
│   │
│   ├── fixtures/
│   │   └── testContext.ts
│   │
│   ├── config/
│   │   └── environment.ts
│   │
│   ├── utils/
│   │   ├── logger.ts
│   │   ├── testData.ts
│   │   └── screenshot.ts
│   │
│   └── hooks/
│       └── hooks.ts
│
├── reports/
│   └── allure-results/
│
├── playwright.config.ts
├── cucumber.config.ts
├── package.json
├── tsconfig.json
├── .env
├── .env.example
├── .gitignore
└── README.md


BDD ARCHITECTURE

Use:

Gherkin Feature
        ↓
Step Definitions
        ↓
Page Objects
        ↓
Playwright
        ↓
Application

Business behavior must be written in Gherkin.

Step definitions must remain thin.

Do not put locator logic inside step definitions.

Do not put business assertions directly into feature files.

Do not duplicate automation logic across step definitions.

POM ARCHITECTURE

Use Page Object Model.

Each page should have:

- Page instance
- Locators
- Navigation methods
- Action methods
- State/query methods
- Business-level reusable methods

Page objects must not contain test-specific data.

Page objects must not contain Cucumber scenario logic.

Page objects must not depend on other step definitions.

BASE PAGE

Create a reusable BasePage containing common functionality such as:

- navigate
- click
- fill
- getText
- isVisible
- waitForPage
- screenshot
- URL validation

Only create abstractions that provide real reuse.

Do not create unnecessary wrapper methods around every Playwright API.

LOCATOR STRATEGY

Use the following priority:

1. getByRole
2. getByLabel
3. getByPlaceholder
4. getByTestId
5. getByText
6. XPath only when necessary

However, if the project explicitly requires XPath-only locators, use XPath consistently.

Never use:

- brittle absolute XPath
- generated CSS classes
- nth-child selectors unless unavoidable
- dynamic IDs unless stable
- positional XPath when a semantic locator exists

Preferred:

//button[@type='submit']

Avoid:

/html/body/div[2]/div[3]/div[1]/button

Locator strategy must be resilient to UI changes.

SYNCHRONIZATION

Do not use:

- waitForTimeout
- Thread.sleep
- arbitrary fixed waits

Use Playwright's auto-waiting.

Use:

- locator assertions
- expect(locator).toBeVisible()
- expect(locator).toHaveText()
- expect(page).toHaveURL()
- waitForURL when appropriate
- waitForLoadState only when genuinely required

Do not add explicit waits where Playwright's auto-waiting already handles synchronization.

BDD

Use Cucumber with TypeScript.

Use:

- Feature
- Scenario
- Background
- Given
- When
- Then
- And
- Scenario Outline
- Examples
- Tags

Use meaningful tags such as:

@smoke
@regression
@positive
@negative
@login

Do not use excessive tags.

STEP DEFINITIONS

Step definitions must be thin orchestration layers.

Bad:

Then('I should see the login error', async function () {
    await this.page.locator('//div[@class="error"]').isVisible();
});

Preferred:

Then('I should see the invalid login error message', async function () {
    await this.loginPage.verifyInvalidLoginError();
});

Assertions and UI logic should belong to the Page Object or appropriate assertion layer.

ALLURE REPORTING

Implement Allure reporting.

The framework must generate:

- Allure results
- Test status
- Scenario name
- Feature name
- Tags
- Steps
- Attachments
- Screenshots
- Failure details
- Execution metadata

On failure automatically attach:

- Screenshot
- Current URL
- Relevant error information

Where practical, attach Playwright trace information.

Use Allure labels where appropriate:

- feature
- story
- severity
- epic
- suite

Example conceptual mapping:

Feature -> Allure Feature
Scenario -> Allure Story
Tag -> Allure Label
Scenario status -> Allure Status

CONFIGURATION

Create environment-driven configuration.

Support:

ENV=qa
ENV=staging
ENV=production

Configuration should provide:

- baseURL
- username
- password
- browser
- headless
- timeout
- retries
- workers

Use environment variables.

Never commit secrets.

Use:

.env.example

but never commit real credentials.

BROWSER SUPPORT

Support:

- Chromium
- Firefox
- WebKit

Browser must be configurable.

Example:

BROWSER=chromium

HEADLESS=true

PARALLEL EXECUTION

Framework must support parallel execution.

Scenarios must be isolated.

Do not use global mutable state that can cause test interference.

Each scenario must have its own:

- Browser context
- Page
- Scenario state

Do not share authenticated browser state between unrelated scenarios unless explicitly required.

ERROR HANDLING

Implement robust error handling.

Use try/catch only where it adds meaningful context.

Do not use:

try {
    ...
} catch {
}

Do not silently swallow errors.

Errors must preserve the original exception.

Use meaningful error messages.

Example:

try {
    await this.loginButton.click();
} catch (error) {
    throw new Error(
        `Unable to click Salesforce Login button: ${error}`
    );
}

Do not wrap every single Playwright statement in try/catch unnecessarily.

TEST DATA

Separate test data from automation logic.

Support:

- environment variables
- JSON test data
- Scenario Outline
- Examples tables

Do not hardcode usernames/passwords inside step definitions.

SECURITY

Never expose passwords in:

- console logs
- Allure reports
- screenshots where avoidable
- exception messages
- feature files
- source code

Mask sensitive values in logs.

CODE QUALITY

Follow:

- SOLID principles
- DRY
- KISS
- separation of concerns
- clean code
- single responsibility
- strong typing

Avoid:

- any
- unnecessary interfaces
- unnecessary abstractions
- duplicated selectors
- duplicated test logic
- magic strings
- global mutable state

Use async/await consistently.

Every asynchronous Playwright operation must be properly awaited.

O -> OUTPUT

Generate a complete runnable Playwright TypeScript BDD automation framework.

Required files:

package.json
tsconfig.json
playwright.config.ts
cucumber.config.ts
.env.example
.gitignore

features/login.feature

features/step-definitions/login.steps.ts

src/pages/BasePage.ts
src/pages/LoginPage.ts

src/hooks/hooks.ts
src/fixtures/testContext.ts

src/config/environment.ts

src/utils/logger.ts
src/utils/screenshot.ts

Generate additional files only when architecturally necessary.

The framework must be executable using npm scripts such as:

npm install

npm run test

npm run test:smoke

npm run test:regression

npm run allure:generate

npm run allure:open

T -> TEST / ACCEPTANCE CRITERIA

The generated framework must satisfy all of the following:

1. Playwright must be used.
2. TypeScript must be used.
3. Cucumber BDD must be used.
4. Gherkin feature files must be used.
5. Page Object Model must be implemented.
6. Allure reporting must be implemented.
7. Screenshots must be attached to Allure on failure.
8. Playwright traces should be available for failures where practical.
9. TestNG must NOT be used.
10. Selenium must NOT be used.
11. PageFactory must NOT be used.
12. Thread.sleep() must NOT exist.
13. page.waitForTimeout() must NOT exist.
14. Credentials must not be hardcoded.
15. Secrets must not be committed.
16. TypeScript strict mode must be enabled.
17. All asynchronous operations must use await.
18. Step definitions must remain thin.
19. Business logic must be represented through Gherkin.
20. UI interaction logic must remain in Page Objects.
21. Locators must be maintainable.
22. No brittle absolute XPath.
23. No unnecessary waits.
24. No unnecessary try/catch blocks.
25. Exceptions must preserve useful diagnostics.
26. Tests must support parallel execution.
27. Tests must be isolated.
28. Browser configuration must be externalized.
29. Environment configuration must be supported.
30. CI/CD execution must be supported.
31. Smoke and regression tags must be supported.
32. Positive and negative login scenarios must exist.
33. Blank username scenario must exist.
34. Blank password scenario must exist.
35. Invalid credentials scenario must exist.
36. Remember-me behavior must be tested.
37. Successful login must be verified.
38. Invalid login error must be verified.
39. Allure results must be generated.
40. Framework must be maintainable and scalable.
41. No dead code.
42. No unnecessary abstraction.
43. No duplicated locator logic.
44. No duplicated test logic.
45. No hardcoded environment URLs in tests.
46. No passwords in reports or logs.
47. npm scripts must be provided.
48. Framework must compile successfully.
49. Framework must be runnable from command line.
50. Framework must be suitable for enterprise CI/CD execution.

Before producing the final output, internally review the complete framework against every acceptance criterion.

Do not explain the implementation.

Do not provide pseudocode.

Do not provide incomplete snippets.

Generate runnable production-grade code only.

A -> ARCHITECTURE VALIDATION

Before finalizing the generated framework, verify internally:

Requirement
    ↓
Architecture
    ↓
Implementation
    ↓
Test execution
    ↓
Allure reporting
    ↓
Failure handling
    ↓
CI/CD compatibility

Ensure there are no contradictions between:

- Cucumber lifecycle
- Playwright lifecycle
- BrowserContext lifecycle
- Hooks
- Page Objects
- parallel execution
- Allure reporting
- environment configuration

Return only the final framework files and code.