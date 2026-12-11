import { test, expect } from '@playwright/test';
import { STANDARD_USER } from '../../test-data/users';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { ProductPage } from '../../pages/ProductPage';

test.describe('Product details', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        const loginPage = new LoginPage(page);
        await loginPage.login(STANDARD_USER.username, STANDARD_USER.password);
    });

    test('Opening a product shows its name and price', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const productPage = new ProductPage(page);
        await inventoryPage.openProduct('Sauce Labs Backpack');
        await expect(page).toHaveURL(/inventory-item\.html/);
        await expect(productPage.productName).toHaveText('Sauce Labs Backpack');
        await expect(productPage.productPrice).toHaveText('$29.99');
    });

    test('Add to cart from product page updates the badge', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const productPage = new ProductPage(page);
        await inventoryPage.openProduct('Sauce Labs Backpack');
        await expect(page).toHaveURL(/inventory-item\.html/);
        await expect(productPage.productName).toHaveText('Sauce Labs Backpack');
        await productPage.addToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('Back to products returns to the list', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const productPage = new ProductPage(page);
        await inventoryPage.openProduct('Sauce Labs Backpack');
        await productPage.goBack();
        await expect(page).toHaveURL('/inventory.html');
        await expect(inventoryPage.title).toHaveText('Products');
    });
});