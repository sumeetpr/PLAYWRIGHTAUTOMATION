// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout : 40*1000,
  expect : {
    timeout : 40*1000,
  },
  
  projects : [

    {
        name: 'chrome',
        use : {
            browserName : 'chromium',
            headless : false,
            screenshot : 'only-on-failure',
            trace : 'retain-on-failure',
            video : 'retain-on-failure',
            permissions : ['geolocation'],
            ignoreHTTPSErrors : true,
            ...devices['iPhone 11 Pro Max']

        }
    },
    {
           name: 'safari',
        use : {
            browserName : 'webkit',
            headless : false,
            screenshot : 'only-on-failure',
            trace : 'retain-on-failure',
            video : 'retain-on-failure',
            permissions : ['geolocation'],
            ignoreHTTPSErrors : true
        }

    }
  ],

  reporter : 'html'
});

