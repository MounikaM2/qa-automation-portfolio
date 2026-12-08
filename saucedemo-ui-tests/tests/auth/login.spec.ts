import { test, expect } from '@playwright/test';
import { STANDARD_USER } from '../../test-data/users';
import { INVALID_CASES } from '../../test-data/login-cases';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';

test.describe('Login', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Login with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login(STANDARD_USER.username, STANDARD_USER.password);
        await expect(page).toHaveURL('/inventory.html');
        const inventoryPage = new InventoryPage(page);
        await expect(inventoryPage.title).toHaveText('Products');

    });

    for (const loginCase of INVALID_CASES) {
        test(`${loginCase.name} shows error`, async ({ page }) => {
            const loginPage = new LoginPage(page);
            await loginPage.login(loginCase.username, loginCase.password);
            await expect(loginPage.errorMessage).toContainText(loginCase.error);
            await expect(page).toHaveURL('/');
        });
    }


});
