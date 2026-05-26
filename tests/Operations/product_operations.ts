import { ProductPage } from '../Implementation-Web/product_page';

export class ProductOperations {
    constructor(private productPage: ProductPage) {}

    async addDotNetBotToCart() {
        await this.productPage.page
            .getByRole('button', { name: /add to basket/i })
            .nth(0)
            .waitFor({ state: 'visible' });

        await this.productPage.page
            .getByRole('button', { name: /add to basket/i })
            .nth(0)
            .click();
    }
}