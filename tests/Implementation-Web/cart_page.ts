import { Page } from '@playwright/test';

export class CartPage {
    constructor(private page: Page) {}

    get basketLink() {
        return this.page.getByRole('link', { name: /basket/i });
    }
}