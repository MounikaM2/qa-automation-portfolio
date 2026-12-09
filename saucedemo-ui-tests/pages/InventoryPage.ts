import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly title: Locator;
    readonly inventoryItems: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.getByTestId('title');
        this.inventoryItems = page.getByTestId('inventory-item');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
    }

    async addToCart(productName: string) {
        await this.page.getByTestId(`add-to-cart-${productName}`).click();
    }

    async removeFromCart(productName: string) {
        await this.page.getByTestId(`remove-${productName}`).click();
    }
}

