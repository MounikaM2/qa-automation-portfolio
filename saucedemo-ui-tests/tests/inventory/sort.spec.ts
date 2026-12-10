import { test, expect } from '@playwright/test';
import { STANDARD_USER } from '../../test-data/users';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';

test.describe('Sorting', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        const loginPage = new LoginPage(page);
        await loginPage.login(STANDARD_USER.username, STANDARD_USER.password);
    });

    test('Sort by name Z to A', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.sortBy('za');
        const names = await inventoryPage.itemNames.allTextContents();
        const expected = [...names].sort().reverse();
        expect(names).toEqual(expected);
    });

    test('Sort by name A to Z', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.sortBy('za');
        await inventoryPage.sortBy('az');
        const names = await inventoryPage.itemNames.allTextContents();
        const expected = [...names].sort();
        expect(names).toEqual(expected);
    });

    test('Sort by price low to high', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.sortBy('lohi');
        const priceTexts = await inventoryPage.itemPrices.allTextContents();
        const prices = priceTexts.map(p => parseFloat(p.replace('$', '')));
        const expected = [...prices].sort((a, b) => a - b);
        expect(prices).toEqual(expected);
    });

    test('Sort by price high to low', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.sortBy('hilo');
        const priceTexts = await inventoryPage.itemPrices.allTextContents();
        const prices = priceTexts.map(p => parseFloat(p.replace('$', '')));
        const expected = [...prices].sort((a, b) => b - a);
        expect(prices).toEqual(expected);
    });
});