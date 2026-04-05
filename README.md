# Playwright Automation

Playwright-based end-to-end test automation project for the Rahul Shetty Academy demo applications. The repository combines UI flows, API-assisted scenarios, network interception, browser storage reuse, and visual regression checks.

## Tech Stack

- Node.js
- Playwright Test
- JavaScript with ESM modules
- Allure reporting
- GitHub Actions for CI
- Optional Azure Playwright reporter config

## What This Project Covers

- Basic Playwright examples for navigation, assertions, selectors, and multi-page handling
- Page Object Model implementation for login, dashboard, cart, checkout, and order history flows
- Data-driven checkout tests using JSON test data
- API utility methods to authenticate and create orders before UI validation
- Network interception and mocked response testing
- Browser storage state reuse to avoid repeated logins
- Visual snapshot testing with Playwright snapshots
- Allure result generation and report viewing

## Project Structure

```text
.
|-- customFixes/
|   `-- baseTest.js
|-- data/
|   `-- loginTestData.json
|-- pageObjects/
|   |-- CartPage.js
|   |-- DashboardPage.js
|   |-- LoginPage.js
|   |-- OrdersHistoryPage.js
|   |-- OrdersReviewPage.js
|   `-- PageFactory.js
|-- tests/
|   |-- APILoginPlusUI.spec.js
|   |-- firstAutotest.spec.js
|   |-- Login-browser-storage.spec.js
|   |-- logNetwork-calls.spec.js
|   |-- networkIntercept.spec.js
|   |-- visualTesting.spec.js
|   `-- ...
|-- utils/
|   `-- ApiUtils.js
|-- playwright.config.js
|-- playwright.service.config.js
|-- package.json
`-- state.json
```

## Installation

Prerequisites:

- Node.js 18+ recommended
- npm

Install dependencies:

```bash
npm ci
```

Install Playwright browsers if needed:

```bash
npx playwright install
```

## Running Tests

Run the default npm test script:

```bash
npm test
```

This currently runs only `networkIntercept.spec.js`.

Run the full regression suite:

```bash
npm run regressionTests
```

Run only API-tagged tests:

```bash
npm run apitests
```

Run tests with the service-specific config:

```bash
npm run serviceTests
```

Run a single spec directly:

```bash
npx playwright test tests/visualTesting.spec.js
```

## Playwright Configs

### `playwright.config.js`

Primary local config:

- test directory: `tests`
- `workers: 3`
- `retries: 2`
- `fullyParallel: true`
- browser: Chromium
- headed execution
- screenshots and traces enabled
- reporters: line + Allure

### `playwright.config1.js`

Alternate multi-project config:

- Chromium on iPhone 11 Pro Max device emulation
- WebKit project
- HTML reporter

### `playwright.service.config.js`

Service-oriented config using Azure Playwright reporter:

- headless execution
- HTML reporter
- `@azure/playwright/reporter`

## Test Design

### Page Object Model

The `pageObjects/` folder contains reusable page classes. `PageFactory.js` centralizes object creation for:

- `LoginPage`
- `DashboardPage`
- `CartPage`
- `OrdersReviewPage`
- `OrdersHistoryPage`

This is used heavily in checkout and order-verification scenarios.

### API + UI Hybrid Tests

`utils/ApiUtils.js` supports:

- login token generation
- order creation through API

These helpers are used in tests such as:

- `tests/APILoginPlusUI.spec.js`
- `tests/networkIntercept.spec.js`
- `tests/logNetwork-calls.spec.js`
- `tests/visualTesting.spec.js`

### Data-Driven Tests

`data/loginTestData.json` drives repeated purchase-flow coverage for multiple products.

### Custom Fixtures

`customFixes/baseTest.js` extends the Playwright base test with a `loginData` fixture used by custom scenarios.

## Reporting

Generate and open the Allure report:

```bash
npm run generateReport
```

Generated artifacts in the repo include:

- `allure-results/`
- `allure-report/`
- `playwright-report/`
- `test-results/`

## CI

GitHub Actions workflow: `.github/workflows/playwright.yml`

It runs on pushes and pull requests to `main` and `master` and performs:

1. `npm ci`
2. `npx playwright install --with-deps`
3. `npx playwright test`
4. Upload of `playwright-report/`

## Notes and Current Caveats

- Test credentials and product values are currently hard-coded in multiple specs and fixtures.
- Several folders in the repository are generated artifacts and usually would not be committed in a production automation framework.
- `state.json` is reused for browser-storage-based login scenarios.
- Some files in `tests/` are practice or experimental specs rather than polished regression coverage.
- The service config imports Azure Playwright dependencies, but the file currently exports a plain config object rather than using `createAzurePlaywrightConfig`.

## Recommended Next Improvements

- Move credentials and environment-specific values into environment variables
- Add `.env.example`
- Separate stable regression tests from practice/demo specs
- Exclude generated report folders from version control
- Standardize naming conventions across specs and configs
- Add setup instructions for Allure and Azure-specific execution paths
