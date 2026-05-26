import { test, expect } from '@playwright/test';
import { EShopHomePageClass } from '../Implementation-Web/eShop_homepage';
import { HomePageOperations } from '../Operations/homepage_operations';
import { CartPage } from '../Implementation-Web/cart_page';
import { CartOperations } from '../Operations/cart_operations';

test('Add first item to cart and verify in cart', async ({ page }) => {

    const home = new EShopHomePageClass(page);
    const homeOps = new HomePageOperations(home);

    const cartPage = new CartPage(page);
    const cartOps = new CartOperations(cartPage);

    await homeOps.openHomePage();

    // ✅ Add item + capture name
    const productName = await homeOps.addFirstProductToCart();

    // ✅ Wait for UI update (important for Azure + SQL)
    await page.waitForLoadState('networkidle');

    // ✅ Open cart
    await cartOps.openCart();

    // ✅ Validate SAME item appears in cart ✅
    await expect(page.getByText(productName)).toBeVisible();

});