import { test, expect } from '@playwright/test';
import { EShopHomePageClass } from '../Implementation-Web/eShop_homepage';

test('Launch eShop app using navigate method', async ({ page }) => {

    const homePage = new EShopHomePageClass(page);
    await homePage.navigate();
    await expect(page).toHaveURL('http://20.197.16.112');
});
