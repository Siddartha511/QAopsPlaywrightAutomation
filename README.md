# Playwright Automation Framework

## Structure

- `tests/` - Playwright test suites grouped by application feature
- `fixtures/` - Shared Playwright fixtures and application page managers
- `pageObject/` - Page object classes with locators and user actions
- `test-data/` - Environment-based test data
- `features/` - Cucumber BDD feature files and step definitions

## Setup

```powershell
npm install
npx playwright install chromium
```

Copy `.env.example` to `.env` and set your test account details there. `.env` is
git-ignored and is loaded automatically by the Playwright configuration:

```powershell
Copy-Item .env.example .env
```

Use registered test accounts for `ECOMMERCE_USERNAME` and `ECOMMERCE_PASSWORD`.
The separate `PRACTICE_USERNAME` and `PRACTICE_PASSWORD` values are for the
practice login test. Set `ECOMMERCE_PRODUCT_NAME`, `ECOMMERCE_COUNTRY`,
`EVENTHUB_BASE_URL`, `TEST_FIRST_NAME`, `TEST_LAST_NAME`, and `TEST_PHONE` in
`.env` as needed. Node.js 20.12 or newer is required to load `.env` files.

## Run tests

```powershell
npm test
npm run test:smoke
npm run test:regression
npm run test:ecommerce
npm run test:headed
```

The HTML report is generated in `playwright-report/`. Failure traces, screenshots, and videos are written to `test-results/`.

## GitHub Actions CI

The workflow in `.github/workflows/playwright.yml` runs the Chromium test suite
on pushes and pull requests targeting `main` or `master`, and can also be run
manually from the Actions tab. It uploads the Playwright report, test output,
and Allure raw results as a 14-day artifact, including when tests fail.

Before running it, add these repository Actions secrets:

- `ECOMMERCE_USERNAME`
- `ECOMMERCE_PASSWORD`
- `PRACTICE_USERNAME`
- `PRACTICE_PASSWORD`
- `TEST_PHONE`

Add these repository Actions variables:

- `BASE_URL`
- `EVENTHUB_BASE_URL`
- `ECOMMERCE_PRODUCT_NAME`
- `ECOMMERCE_COUNTRY`
- `TEST_FIRST_NAME`
- `TEST_LAST_NAME`

The end-to-end job is skipped for pull requests from forks, where GitHub does
not provide repository secrets to workflows. This prevents exposing test
credentials to untrusted code.

## Allure report

```powershell
npm run test:allure
npm run allure:open
```

The Allure raw results are written to `allure-results/` and the generated HTML report to `allure-report/`.
