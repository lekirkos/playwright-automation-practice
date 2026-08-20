# Playwright Automation Practice

This repository contains Playwright automation practice tests written in TypeScript.

The project was created while learning Playwright basics, browser automation, assertions, multi-browser testing, HTML reporting, and a simple Page Object Model structure.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- Playwright Test Runner

## Project Structure

```text
playwright_automation_practice/
├── pages/
│   ├── LoginPage.ts
│   └── SecurePage.ts
├── tests/
│   ├── login-pom.spec.ts
│   └── example.spec.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Test Coverage

This project includes practice tests for basic and intermediate Playwright concepts.

Covered examples include:

- Page navigation
- Locators
- Form input
- Button clicks
- Assertions
- Multi-browser test execution
- HTML report generation
- Login testing with Page Object Model

## Page Object Model Practice

The project includes a simple Page Object Model example:

```text
pages/
├── LoginPage.ts
└── SecurePage.ts
```

### `LoginPage.ts`

Contains login page locators and actions for:

```text
https://the-internet.herokuapp.com/login
```

Example action:

```typescript
await loginPage.login('tomsmith', 'SuperSecretPassword!');
```

### `SecurePage.ts`

Contains checks for the secure area after successful login.

Example checks:

```typescript
await securePage.expectLoaded();
await securePage.expectSuccessMessage();
```

This keeps selectors and page actions separate from the test file.

## How to Install

Install dependencies:

```bash
npm install
```

Install Playwright browsers if needed:

```bash
npx playwright install
```

## How to Run Tests

Run all tests:

```bash
npx playwright test
```

On Windows PowerShell, use:

```powershell
npx.cmd playwright test
```

Run only the Page Object Model test:

```powershell
npx.cmd playwright test tests/login-pom.spec.ts
```

## Test Report

Playwright generates an HTML report after running tests.

To open the report:

```bash
npx playwright show-report
```

On Windows PowerShell:

```powershell
npx.cmd playwright show-report
```

## Example Successful Run

```text
Running 15 tests using 6 workers
15 passed
```

## What This Project Demonstrates

This repository shows practice with Playwright automation concepts, including:

- Playwright test basics
- TypeScript test files
- Browser automation
- Locator usage
- Assertions
- Multi-browser testing
- HTML reporting
- Simple Page Object Model
- Cleaner test organization

## Notes

This is a learning/practice project, not a full production automation framework.

The following folders are excluded from Git using `.gitignore`:

```text
node_modules/
playwright-report/
test-results/
.idea/
```

To run this project on another machine:

```bash
npm install
npx playwright install
npx playwright test
```

On Windows PowerShell:

```powershell
npm install
npx.cmd playwright install
npx.cmd playwright test
```