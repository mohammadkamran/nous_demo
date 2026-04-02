import { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly inventoryItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator('.shopping_cart_link');
    this.inventoryItems = page.locator('.inventory_item');
  }

  async addAnyProductToCart(): Promise<string> {
    const firstItem = this.inventoryItems.first();
    const productName = (await firstItem.locator('.inventory_item_name').innerText()).trim();
    await firstItem.getByRole('button', { name: 'Add to cart' }).click();
    return productName;
  }

  async openCart() {
    await this.cartLink.click();
  }
}
