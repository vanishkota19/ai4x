# Salesforce Login BDD Automation Framework

Enterprise-grade UI automation framework for the Salesforce login page using **Playwright**, **TypeScript**, **Cucumber BDD**, **Page Object Model**, and **Allure reporting**.

## Stack

- [Playwright](https://playwright.dev) (library mode) — browser automation
- [Cucumber.js](https://github.com/cucumber/cucumber-js) — BDD/Gherkin execution
- TypeScript (strict) — typesafe step definitions, page objects, and config
- Allure (`allure-cucumberjs` + `allure-js-commons`) — rich test reports
- ESLint + Prettier — code quality

## Prerequisites

- Node.js >= 18
- npm

## Setup

```bash
npm install
npx playwright install chromium
```

Create your local environment file from the template and fill in real credentials:

```bash
cp .env.example .env
# edit .env, set USERNAME and PASSWORD
```

> **Never commit real credentials.** `.env` is gitignored. Use CI secrets in GitHub Actions.

## Running tests

```bash
npm run test              # full suite, parallel
npm run test:smoke        # only @smoke scenarios
npm run test:regression   # only @regression scenarios
```

### Environment & browser configuration

All configuration is environment-driven via `.env` / environment variables:

| Variable  | Default             | Description                                  |
| --------- | ------------------- | -------------------------------------------- |
| `ENV`     | `qa`                | Profile: `qa`, `staging`, `production`       |
| `BASE_URL`| per-ENV default     | Override the application URL                 |
| `USERNAME`| —                   | Valid user (required, from secrets)          |
| `PASSWORD`| —                   | Password (required, from secrets)            |
| `BROWSER` | `chromium`          | `chromium`, `firefox`, or `webkit`           |
| `HEADLESS`| `true`              | Run headed with `HEADLESS=false`             |
| `TIMEOUT` | `30000`             | Playwright timeout (ms)                      |
| `RETRIES` | `0`                 | Scenario retry count                         |
| `WORKERS` | `4`                 | Parallel workers                             |

Example:

```bash
ENV=staging BROWSER=firefox HEADLESS=false npm run test:smoke
```

## Reports

```bash
npm run allure:generate   # build HTML report from allure-results
npm run allure:open       # open the report in a browser
```

On failure, Allure automatically attaches:

- A screenshot
- The current URL
- The error message
- A Playwright trace archive

## Project structure

```
├── features/                    # Gherkin features + step definitions
│   ├── login.feature
│   └── step-definitions/
├── src/
│   ├── pages/                   # Page Object Model (BasePage, LoginPage)
│   ├── fixtures/                # Cucumber World / test context
│   ├── hooks/                   # Before/After hooks (browser, context, Allure)
│   ├── config/                  # environment.ts (typed env config)
│   └── utils/                   # logger (masked), screenshot, test data
├── test-data/                   # per-environment JSON test data
├── .github/workflows/ci.yml     # GitHub Actions pipeline
├── cucumber.config.ts           # Cucumber.js config (Allure formatter)
└── playwright.config.ts         # reference config (runner is Cucumber)
```

## Architecture

```
Gherkin Feature
     ↓
Step Definitions (thin orchestration)
     ↓
Page Objects (locators + actions + assertions)
     ↓
Playwright (browser automation)
     ↓
Application Under Test
```

- **Locators** are semantic (role/label/placeholder) with stable fallbacks — resilient to Salesforce UI variation.
- **Synchronization** relies on Playwright's auto-waiting — no `waitForTimeout`.
- **Isolation** — each scenario gets a fresh browser context, page, and World; parallel workers are safe.
- **Secrets** never appear in features, step definitions, page objects, logs, or reports (logger masks values).

## CI/CD

The included GitHub Actions workflow installs dependencies and Chromium, runs typecheck + lint, executes the regression suite (credentials injected from `SF_USERNAME` / `SF_PASSWORD` secrets), and uploads the Allure report as an artifact.

## Quality checks

```bash
npm run typecheck   # strict TypeScript
npm run lint        # ESLint
npm run format      # Prettier
```
