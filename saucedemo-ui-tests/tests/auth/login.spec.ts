import { test, expect } from '@playwright/test';
import { STANDARD_USER } from '../../test-data/users';
import { INVALID_CASES } from '../../test-data/login-cases';

test.describe('Login', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Login with valid credentials', async ({ page }) => {
        await page.getByTestId('username').fill(STANDARD_USER.username);
        await page.getByTestId('password').fill(STANDARD_USER.password);
        await page.getByTestId('login-button').click();
        await expect(page).toHaveURL('/inventory.html');
        await expect(page.getByTestId('title')).toHaveText('Products');
    });
    
    for (const loginCase of INVALID_CASES) {
        test(`${loginCase.name} shows error`, async ({ page }) => {
            await page.getByTestId('username').fill(loginCase.username);
            await page.getByTestId('password').fill(loginCase.password);
            await page.getByTestId('login-button').click();
            await expect(page.getByTestId('error')).toContainText(loginCase.error);
            await expect(page).toHaveURL('/');

        });
    }

});
