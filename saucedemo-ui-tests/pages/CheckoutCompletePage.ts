import { Page, Locator } from '@playwright/test';

export class CheckoutCompletePage {
    readonly page: Page;
    readonly completeHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.completeHeader = page.getByTestId('complete-header');
    }
}