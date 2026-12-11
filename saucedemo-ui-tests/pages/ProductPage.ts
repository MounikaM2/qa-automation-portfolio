import { Page, Locator } from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly addToCartButton: Locator;
    readonly backButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productName = page.getByTestId('inventory-item-name');
        this.productPrice = page.getByTestId('inventory-item-price');
        this.addToCartButton = page.getByTestId('add-to-cart');
        this.backButton = page.getByTestId('back-to-products');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async goBack() {
        await this.backButton.click();
    }

}