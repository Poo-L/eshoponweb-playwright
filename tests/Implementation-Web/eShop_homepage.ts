import { Page } from '@playwright/test';

export class EShopHomePageClass {
    constructor(private page: Page) {}

    async navigate() {
        await this.page.goto('/');
        await this.page.waitForLoadState('networkidle');
    }

    get productCards() {
    return this.page.locator('.catalog-item');
}

get firstProductTitle() {
    return this.productCards.first().getByRole('heading'); 
}

get firstAddToCartButton() {
    return this.productCards.first().getByRole('button', { name: /add to basket/i });
}
}