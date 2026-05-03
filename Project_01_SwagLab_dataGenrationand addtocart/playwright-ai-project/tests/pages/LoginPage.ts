import { Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    // prefer retrying navigation to handle transient network issues
    try {
      // dynamic require to avoid top-level circular import in some environments
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const { retryGoto } = require('../helpers/retryGoto');
      await retryGoto(this.page, 'https://www.saucedemo.com/');
    } catch {
      await this.page.goto('https://www.saucedemo.com/');
    }
    await this.page.waitForLoadState('networkidle');
  }

  async login(username: string, password: string) {
    await this.page.fill('#user-name', username);
    await this.page.fill('#password', password);
    await this.page.click('#login-button');
    await this.page.waitForLoadState('networkidle');
  }

  async expectError(messageRegex: RegExp) {
    const err = this.page.locator('.error-message-container');
    await expect(err).toBeVisible();
    await expect(err).toHaveText(messageRegex);
  }
}
