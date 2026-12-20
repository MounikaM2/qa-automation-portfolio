import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly title: Locator;
    readonly itemNames: Locator;
    readonly cartItems: Locator;
    readonly itemQuantities: Locator;
    readonly continueShoppingButton: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.getByTestId('title');
        this.itemNames = page.getByTestId('inventory-item-name');
        this.cartItems = page.getByTestId('inventory-item');
        this.itemQuantities = page.getByTestId('item-quantity');
        this.continueShoppingButton = page.getByTestId('continue-shopping');
        this.checkoutButton = page.getByTestId('checkout');
    }

    async removeItem(productName: string) {
        await this.page.getByTestId(`remove-${productName}`).click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }

    async checkout() {
        await this.checkoutButton.click();
    }
}