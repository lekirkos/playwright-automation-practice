import { Page, Locator, expect } from '@playwright/test';

export class SecurePage {
  readonly page: Page;
  readonly flashMessage: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.flashMessage = page.locator('#flash');
    this.logoutButton = page.locator('.button.secondary.radius');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/.*secure/);
    await expect(this.logoutButton).toBeVisible();
  }

  async expectSuccessMessage() {
    await expect(this.flashMessage).toContainText('You logged into a secure area!');
  }
}