const PASSWORD_MASK = "********";

function maskSensitiveValue(value: string): string {
  return value.length === 0 ? "" : PASSWORD_MASK;
}

/**
 * Structured logger. Never logs raw secrets - sensitive values are masked.
 */
export const logger = {
  info(message: string, ...args: unknown[]): void {
    console.log(`[INFO] ${message}`, ...args);
  },
  warn(message: string, ...args: unknown[]): void {
    console.warn(`[WARN] ${message}`, ...args);
  },
  error(message: string, ...args: unknown[]): void {
    console.error(`[ERROR] ${message}`, ...args);
  },
  /**
   * Log a credential without exposing its value.
   */
  logCredentials(label: string, username: string, password: string): void {
    logger.info(`${label}: user="${username}" password=${maskSensitiveValue(password)}`);
  },
};

export { maskSensitiveValue };
