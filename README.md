# Playwright Automation Practice

I worked on this project during a QA automation seminar to get familiar with Playwright and TypeScript.

I used https://the-internet.herokuapp.com/ to practice a few different scenarios:

- Login with valid credentials
- Login with invalid credentials
- Opening a new tab and switching back to the original page

I also tried writing the login tests using the Page Object Model to see how I could separate the page elements and actions from the tests.

The tests are configured to run on Chromium, Firefox and WebKit.

## How to run

Make sure you have Node.js 20 or later installed.

Install the dependencies and browsers:

```bash
npm install
npx playwright install
```

Run the tests:

```bash
npx playwright test
```

To open the HTML report:

```bash
npx playwright show-report
```
