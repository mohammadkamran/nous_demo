import { expect, Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;
  readonly cartItemNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.locator('#checkout');
    this.cartItemNames = page.locator('.cart_item .inventory_item_name');
  }

  async expectProductVisible(productName: string) {
    await expect(this.cartItemNames.filter({ hasText: productName })).toBeVisible();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
