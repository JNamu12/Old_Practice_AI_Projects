import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async startCheckout() {
    await this.page.click('#checkout');
    await this.page.waitForSelector('#first-name');
  }

  async fillCustomer(firstName: string, lastName: string, postalCode: string) {
    await this.page.fill('#first-name', firstName);
    await this.page.fill('#last-name', lastName);
    await this.page.fill('#postal-code', postalCode);
    await this.page.click('#continue');
  }

  async finish() {
    await this.page.click('#finish');
    await expect(this.page.locator('.complete-header')).toHaveText(/Thank you for your order/i);
  }
}
