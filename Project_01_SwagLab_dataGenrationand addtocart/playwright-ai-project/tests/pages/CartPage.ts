import { Page, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async addFirstTwoItems() {
    const first = this.page.locator('.inventory_item').first().locator('button');
    const second = this.page.locator('.inventory_item').nth(1).locator('button');
    await first.click();
    await second.click();
  }

  async openCart() {
    await this.page.click('.shopping_cart_link');
    await this.page.waitForLoadState('networkidle');
  }

  async expectItemCount(count: number) {
    const items = this.page.locator('.cart_item');
    await expect(items).toHaveCount(count);
  }

  async removeFirstItem() {
    const items = this.page.locator('.cart_item');
    await items.first().locator('button').click();
  }
}
