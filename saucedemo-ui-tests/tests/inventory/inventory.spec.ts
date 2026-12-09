import { test, expect } from '@playwright/test';
import { STANDARD_USER } from '../../test-data/users';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';

test.describe('Inventory', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        const loginPage = new LoginPage(page);
        await loginPage.login(STANDARD_USER.username, STANDARD_USER.password);
    });

    test('Product page shows 6 items', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await expect(inventoryPage.inventoryItems).toHaveCount(6);
    });

    test('Add to cart shows badge count 1', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.addToCart('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('Remove from cart hides the badge', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.addToCart('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.removeFromCart('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toBeHidden();
    });
});