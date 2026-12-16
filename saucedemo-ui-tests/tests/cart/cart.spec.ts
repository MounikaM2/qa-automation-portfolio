import { test, expect } from '@playwright/test';
import { STANDARD_USER } from '../../test-data/users';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Cart', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        const loginPage = new LoginPage(page);
        await loginPage.login(STANDARD_USER.username, STANDARD_USER.password);
    });

    test('Added items appear in the cart', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        await inventoryPage.addToCart('sauce-labs-backpack');
        await inventoryPage.addToCart('sauce-labs-bike-light');
        await inventoryPage.openCart();
        await expect(cartPage.cartItems).toHaveCount(2);
        await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    });

    test('Removing an item from the cart', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        await inventoryPage.addToCart('sauce-labs-backpack');
        await inventoryPage.addToCart('sauce-labs-bike-light');
        await inventoryPage.openCart();
        await expect(cartPage.cartItems).toHaveCount(2);
        await cartPage.removeItem('sauce-labs-backpack');
        await expect(cartPage.cartItems).toHaveCount(1);
        await expect(cartPage.itemNames).toHaveText('Sauce Labs Bike Light');
    });

    test('Continue shopping returns to products', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        await inventoryPage.openCart();
        await cartPage.continueShopping();
        await expect(page).toHaveURL('/inventory.html');
        await expect(inventoryPage.title).toHaveText('Products');
    });
});