import type { Page } from '@playwright/test';

export class Dashboard {
    readonly titles;
    readonly products;
    readonly cart;

    constructor(private readonly page: Page) {
        this.titles = page.locator(".card-body b")
        this.products = page.locator(".card-body");
        this.cart = page.locator("[routerlink*='cart']");
    }

    async searchProduct(productName: string) {
        const product = this.products.filter({ hasText: productName });
        await product.waitFor();
        await product.getByRole('button', { name: 'Add To Cart' }).click();
    }

    async navigateToCart() {
        await this.cart.click();

    }
}