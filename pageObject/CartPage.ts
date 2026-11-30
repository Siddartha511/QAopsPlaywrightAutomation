import type { Page } from '@playwright/test';

export class CartPage {
    readonly checkoutButton;

    constructor(private readonly page: Page) {
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    }

    async productValidation(productName: string) {
        await this.page.locator("div li").first().waitFor();
        return await this.page.getByText(productName, { exact: true }).isVisible();
    }

    async checkout(country = 'India') {
        await this.checkoutButton.click();
        await this.page.locator("[placeholder*='Country']").pressSequentially(country.slice(0, 3), { delay: 150 });
        const dropdown = this.page.locator(".ta-results");
        await dropdown.waitFor();
        const countryOptions = dropdown.locator('button');
        const count = await countryOptions.count();
        for (let i = 0; i < count; i++) {
            const text = (await countryOptions.nth(i).textContent())?.trim();
            if (text === country) {
                await countryOptions.nth(i).click();
                return;
            }
        }
        throw new Error(`Country option "${country}" was not found`);
    }
}