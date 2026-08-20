import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SecurePage } from '../pages/SecurePage';

test.describe('Login with Page Object Model', () => {
  test('valid login redirects to secure area', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const securePage = new SecurePage(page);

    await loginPage.goto();
    await loginPage.login('tomsmith', 'SuperSecretPassword!');

    await securePage.expectLoaded();
    await securePage.expectSuccessMessage();
  });

  test('invalid login shows error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('wronguser', 'SuperSecretPassword!');

    const message = await loginPage.getFlashMessage();
    expect(message).toContain('Your username is invalid!');
  });
});