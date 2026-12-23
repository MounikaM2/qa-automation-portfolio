import { test, expect } from '@playwright/test';
import { STANDARD_USER } from '../../test-data/users';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutInfoPage } from '../../pages/CheckoutInfoPage';
import { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../../pages/CheckoutCompletePage';
import { LoginPage } from '../../pages/LoginPage';
import { createCheckoutData } from '../../test-data/factories/checkout-data';
import { checkoutValidationCases } from '../../test-data/checkout-cases';

test.describe('Checkout', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        const loginPage = new LoginPage(page);
        await loginPage.login(STANDARD_USER.username, STANDARD_USER.password);
    });

    test('Complete checkout with valid details', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutInfoPage = new CheckoutInfoPage(page);
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        const checkoutCompletePage = new CheckoutCompletePage(page);
        const checkoutData = createCheckoutData();
        await inventoryPage.addToCart('sauce-labs-backpack');
        await inventoryPage.addToCart('sauce-labs-bike-light');
        await inventoryPage.openCart();
        await cartPage.checkout();
        await checkoutInfoPage.fillInfo(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
        await checkoutInfoPage.continueCheckout();
        await expect(checkoutOverviewPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
        await checkoutOverviewPage.finish();
        await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!');
    });

    for (const testCase of checkoutValidationCases) {
        test(`Show error when ${testCase.field} is empty`, async ({ page }) => {
            const inventoryPage = new InventoryPage(page);
            const cartPage = new CartPage(page);
            const checkoutInfoPage = new CheckoutInfoPage(page);
            const checkoutData = createCheckoutData(testCase.overrides);
            await inventoryPage.addToCart('sauce-labs-backpack');
            await inventoryPage.openCart();
            await cartPage.checkout();
            await checkoutInfoPage.fillInfo(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
            await checkoutInfoPage.continueCheckout();
            await expect(checkoutInfoPage.errorMessage).toHaveText(testCase.error);
        });
    }
});