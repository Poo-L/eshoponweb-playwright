import { test, expect } from '@playwright/test';
import { EShopHomePageClass } from '../Implementation-Web/eShop_homepage';
import { LoginPage } from '../Implementation-Web/login_page';

test('User login works', async ({ page }) => {

    const homepage = new EShopHomePageClass(page);
    const login = new LoginPage(page);

    await homepage.navigate();

    await login.loginLink.click();
    await login.emailField.fill('demouser@microsoft.com');
    await login.passwordField.fill('Pass@word1');

    await login.loginButton.click();
    await expect(page.locator('text=demouser@microsoft.com')).toBeVisible();
});