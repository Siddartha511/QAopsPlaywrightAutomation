import { When, Then, Given } from '@cucumber/cucumber';
import { POmanager } from '../../pageObject/POmanager';
import { expect } from '@playwright/test';
import { chromium } from 'playwright';
import { baseUrl, ecommerceUser, productName, country } from '../../test-data/ecommerce';

Given('Users details', { timeout: 100 * 1000 }, async function () {
    expect(ecommerceUser.username, 'ECOMMERCE_USERNAME is required').toBeTruthy();
    expect(ecommerceUser.password, 'ECOMMERCE_PASSWORD is required').toBeTruthy();
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({ baseURL: baseUrl });
    const page = await context.newPage();
    this.pomanager = new POmanager(page);

    const loginPage = this.pomanager.getLoginPage();
    await loginPage.goTo();
    await loginPage.login(ecommerceUser.username, ecommerceUser.password);

});
When('Adding product to the cart', async function () {
    expect(productName, 'ECOMMERCE_PRODUCT_NAME is required').toBeTruthy();
    const dashboard = this.pomanager.getDashboard();
    await dashboard.searchProduct(productName);
    await dashboard.navigateToCart();

});
Then('verify the item is added to the cart', async function () {
    expect(country, 'ECOMMERCE_COUNTRY is required').toBeTruthy();
    const cartpage = this.pomanager.getCartPage();
    const visible = await cartpage.productValidation(productName);
    await expect(visible).toBeTruthy();
    await cartpage.checkout(country);

});
When('Enter valid details to place the order', async function () {
    // Write code here that turns the phrase above into concrete actions
    const Orderverification = this.pomanager.getOrderVerification();
    await expect(Orderverification.userName).toHaveText(ecommerceUser.username);
    await Orderverification.emailVerification();
    await expect(Orderverification.ThankYouMsg).toHaveText(" Thankyou for the order. ");
    this.orderId = await Orderverification.getOrdersId();
    console.log(this.orderId);
});
Then('verify order is present in the order History', async function () {
    // Write code here that turns the phrase above into concrete actions
    const myorderspage = this.pomanager.getMyOrderPage();
    await myorderspage.gotoMyOrders();
    const actualOrderId = await myorderspage.verifyOrderID(this.orderId);
    await expect(this.orderId.includes(actualOrderId)).toBeTruthy();
});
