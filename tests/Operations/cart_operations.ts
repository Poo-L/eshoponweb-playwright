import { CartPage } from '../Implementation-Web/cart_page';

export class CartOperations {
    constructor(private cartPage: CartPage) {}

    async openCart() {
        await this.cartPage.basketLink.waitFor({ state: 'visible' });
        await this.cartPage.basketLink.click();
    }
}