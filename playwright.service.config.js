import { defineConfig } from '@playwright/test';
import { createAzurePlaywrightConfig, ServiceOS } from '@azure/playwright';
import { DefaultAzureCredential } from '@azure/identity';
import { devices } from '@playwright/test';           // example import

/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  testDir: './tests',
  timeout: 30_000,
  retries: 1,
  use: {
    headless: true,
    launchOptions: {
      slowMo: 50
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    // …other projects…
  ],
  reporter: [
    ["html", { open: "never" }],
    ["@azure/playwright/reporter"],
  ],
};

export default config;   // ESM export
