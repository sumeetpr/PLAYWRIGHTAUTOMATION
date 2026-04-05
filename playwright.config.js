// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  workers : 3,
  retries : 2,
  timeout : 40*1000,
  fullyParallel: true,

  expect : {
    timeout : 40*1000,
  },
  
  use:{
    browserName : 'chromium',
    headless : false,
    screenshot : 'on',
    trace : 'on'
  },
  reporter : [["line"], ['allure-playwright']]
});

