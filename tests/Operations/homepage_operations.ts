import { EShopHomePageClass } from '../Implementation-Web/eShop_homepage';

export class HomePageOperations {
    constructor(private homePage: EShopHomePageClass) {}

    async openHomePage() {
        await this.homePage.navigate();
    }

    async addFirstProductToCart(): Promise<string> {

    // ✅ wait for ANY product button instead (more reliable)
    await this.homePage.firstAddToCartButton.waitFor({ state: 'visible' });

    // ✅ NOW safely capture product title
    const productName =
        (await this.homePage.firstProductTitle.textContent())?.trim() || '';

    // ✅ click add to basket
    await this.homePage.firstAddToCartButton.click();

    return productName;
}

}