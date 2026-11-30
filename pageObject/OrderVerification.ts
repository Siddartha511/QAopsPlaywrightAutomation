import type { Page } from '@playwright/test';

export class OrderVerification {
    readonly userName;
    readonly submitButton;
    readonly ThankYouMsg;
    readonly orderId;

    constructor(page: Page) {
        this.userName = page.locator(".user__name [type='text']").first();
        this.submitButton = page.locator(".btnn");
        this.ThankYouMsg = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");

    }
    async emailVerification() {
        await this.submitButton.click();
        await this.ThankYouMsg.waitFor();
    }

    async getOrdersId() {
        return (await this.orderId.textContent()) || '';

    }
}