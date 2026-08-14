import * as fs from "node:fs";
import * as path from "node:path";
import { getConfig } from "../config/environment";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginTestData {
  validUser: LoginCredentials;
  invalidUser: LoginCredentials;
}

interface RawLoginTestData {
  validUser: {
    username: string;
    password: string;
  };
  invalidUser: {
    username: string;
    password: string;
  };
}

const TEST_DATA_DIR = path.resolve(__dirname, "../../../test-data");

function loadTestDataForEnvironment(env: string): RawLoginTestData {
  const filePath = path.join(TEST_DATA_DIR, `login.${env}.json`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Test data file not found for environment "${env}": ${filePath}`);
  }
  return JSON.parse(fs.readFileSync(filePath, "utf-8")) as RawLoginTestData;
}

/**
 * Resolve test data for the current environment, merging env-secret overrides.
 * Never hardcodes credentials in feature files, step definitions, or page objects.
 */
export function getTestData(): LoginTestData {
  const config = getConfig();
  const raw = loadTestDataForEnvironment(config.environment);

  return {
    validUser: {
      username: raw.validUser.username || config.username,
      password: raw.validUser.password || config.password,
    },
    invalidUser: {
      username: raw.invalidUser.username,
      password: raw.invalidUser.password,
    },
  };
}
