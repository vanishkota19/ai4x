import "dotenv/config";

export type Environment = "qa" | "staging" | "production";
export type BrowserName = "chromium" | "firefox" | "webkit";

const DEFAULT_BASE_URLS: Record<Environment, string> = {
  qa: "https://login.salesforce.com/?locale=in",
  staging: "https://test.salesforce.com/?locale=in",
  production: "https://login.salesforce.com/?locale=in",
};

const SUPPORTED_BROWSERS: BrowserName[] = ["chromium", "firefox", "webkit"];
const SUPPORTED_ENVIRONMENTS: Environment[] = ["qa", "staging", "production"];

export interface TestConfig {
  environment: Environment;
  baseUrl: string;
  browser: BrowserName;
  headless: boolean;
  timeoutMs: number;
  retries: number;
  workers: number;
  username: string;
  password: string;
}

function parseBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value.trim() === "") {
    return fallback;
  }
  const normalized = value.trim().toLowerCase();
  return normalized === "true" || normalized === "1" || normalized === "yes";
}

function parseNumber(value: string | undefined, fallback: number): number {
  if (value === undefined || value.trim() === "") {
    return fallback;
  }
  const parsed = Number.parseInt(value.trim(), 10);
  if (Number.isNaN(parsed)) {
    return fallback;
  }
  return parsed;
}

function resolveEnvironment(raw: string | undefined): Environment {
  const env = (raw ?? "qa").trim().toLowerCase() as Environment;
  if (!SUPPORTED_ENVIRONMENTS.includes(env)) {
    throw new Error(
      `Unsupported ENV "${raw}". Supported values: ${SUPPORTED_ENVIRONMENTS.join(", ")}.`,
    );
  }
  return env;
}

function resolveBrowser(raw: string | undefined): BrowserName {
  const browser = (raw ?? "chromium").trim().toLowerCase() as BrowserName;
  if (!SUPPORTED_BROWSERS.includes(browser)) {
    throw new Error(
      `Unsupported BROWSER "${raw}". Supported values: ${SUPPORTED_BROWSERS.join(", ")}.`,
    );
  }
  return browser;
}

function requireSecret(value: string | undefined, name: string): string {
  if (value === undefined || value.trim() === "") {
    throw new Error(
      `Missing required environment variable "${name}". Provide it in .env or the CI secrets. ` +
        `Never commit real credentials to the repository.`,
    );
  }
  return value.trim();
}

let cachedConfig: TestConfig | undefined;

export function getConfig(): TestConfig {
  if (cachedConfig) {
    return cachedConfig;
  }

  const environment = resolveEnvironment(process.env.ENV);
  const browser = resolveBrowser(process.env.BROWSER);

  const config: TestConfig = {
    environment,
    baseUrl: (process.env.BASE_URL ?? DEFAULT_BASE_URLS[environment]).trim(),
    browser,
    headless: parseBoolean(process.env.HEADLESS, true),
    timeoutMs: parseNumber(process.env.TIMEOUT, 30000),
    retries: parseNumber(process.env.RETRIES, 0),
    workers: parseNumber(process.env.WORKERS, 4),
    username: requireSecret(process.env.USERNAME, "USERNAME"),
    password: requireSecret(process.env.PASSWORD, "PASSWORD"),
  };

  cachedConfig = Object.freeze(config);
  return cachedConfig;
}
