import type { Page } from '@playwright/test';

export class MyOrdersPage {
  readonly MyOrdersButton;
  readonly actualOrderId;

  constructor(private readonly page: Page) {
    this.MyOrdersButton = page.locator("button[routerlink*='myorders']");
    this.actualOrderId = page.locator(".col-text");
  }

  async gotoMyOrders() {
    await this.MyOrdersButton.click();
  }
  async verifyOrderID(orderId: string) {
    await this.page.locator("tbody").waitFor();
    const normalizedOrderId = orderId.replace(/[^a-zA-Z0-9]/g, '');
    const row = this.page.locator("tbody tr").filter({ hasText: normalizedOrderId });
    await row.first().waitFor();
    await row.first().locator("button").first().click();
    await this.actualOrderId.waitFor();
    return ((await this.actualOrderId.textContent()) || '').trim();
  }
}