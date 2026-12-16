import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly title: Locator;
    readonly inventoryItems: Locator;
    readonly cartBadge: Locator;
    readonly sortDropdown: Locator;
    readonly itemNames: Locator;
    readonly itemPrices: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.getByTestId('title');
        this.inventoryItems = page.getByTestId('inventory-item');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
        this.sortDropdown = page.getByTestId('product-sort-container');
        this.itemNames = page.getByTestId('inventory-item-name');
        this.itemPrices = page.getByTestId('inventory-item-price');
        this.cartLink = page.getByTestId('shopping-cart-link');
    }

    async addToCart(productName: string) {
        await this.page.getByTestId(`add-to-cart-${productName}`).click();
    }

    async removeFromCart(productName: string) {
        await this.page.getByTestId(`remove-${productName}`).click();
    }

    async sortBy(option: string) {
        await this.sortDropdown.selectOption(option);
    }

    async openProduct(name: string) {
        await this.itemNames.filter({ hasText: name }).click();
    }

    async openCart() {
        await this.cartLink.click();
    }
}