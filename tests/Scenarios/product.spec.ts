import { test, expect } from '@playwright/test';
import { EShopHomePageClass } from '../Implementation-Web/eShop_homepage';
import { HomePageOperations } from '../Operations/homepage_operations';

test('Product is visible on homepage', async ({ page }) => {

    const homepage = new EShopHomePageClass(page);
    const operations = new HomePageOperations(homepage);

    await operations.openHomePage();

    await expect(page.locator('text=Add to Basket').first()).toBeVisible();
});