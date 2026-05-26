import { Page } from '@playwright/test';

export class ProductPage {
    constructor(public page: Page) {}

    get addToBasketForDotNetBot() {
    return this.page.locator('text=.NET Bot').locator('..').getByRole('button');
}

get firstAddToCartButton() {
    return this.page.getByRole('button', { name: /Add to Basket/i }).first();
}


get quantityInput() {
    return this.page.getByRole('spinbutton');
}
}
