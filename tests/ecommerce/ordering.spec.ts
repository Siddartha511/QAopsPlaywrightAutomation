import { test, expect } from '../../fixtures/testFixtures';
import { ecommerceUser, productName, country } from '../../test-data/ecommerce';

test.describe('Ecommerce ordering', () => {
  test('@smoke @regression places an order and verifies it in order history', async ({ ecommercePages }) => {
    expect(ecommerceUser.username, 'ECOMMERCE_USERNAME is required').toBeTruthy();
    expect(ecommerceUser.password, 'ECOMMERCE_PASSWORD is required').toBeTruthy();
    expect(productName, 'ECOMMERCE_PRODUCT_NAME is required').toBeTruthy();
    expect(country, 'ECOMMERCE_COUNTRY is required').toBeTruthy();

    const loginPage = ecommercePages.getLoginPage();
    await test.step('Login', async () => {
      await loginPage.goTo();
      await loginPage.login(ecommerceUser.username, ecommerceUser.password);
    });

    const dashboard = ecommercePages.getDashboard();
    await test.step('Add product to cart', async () => {
      await dashboard.searchProduct(productName);
      await dashboard.navigateToCart();
    });

    const cartPage = ecommercePages.getCartPage();
    await test.step('Validate cart and checkout', async () => {
      expect(await cartPage.productValidation(productName)).toBeTruthy();
      await cartPage.checkout(country);
    });

    const orderVerification = ecommercePages.getOrderVerification();
    let orderId = '';
    await test.step('Place order and capture order ID', async () => {
      await expect(orderVerification.userName).toHaveText(ecommerceUser.username);
      await orderVerification.emailVerification();
      await expect(orderVerification.ThankYouMsg).toContainText('Thankyou for the order');
      orderId = (await orderVerification.getOrdersId()).trim();
      expect(orderId).not.toBe('');
    });

    await test.step('Verify order in history', async () => {
      const myOrdersPage = ecommercePages.getMyOrderPage();
      await myOrdersPage.gotoMyOrders();
      const actualOrderId = await myOrdersPage.verifyOrderID(orderId);
      expect(actualOrderId.replace(/[^a-zA-Z0-9]/g, '')).toBe(
        orderId.replace(/[^a-zA-Z0-9]/g, '')
      );
    });
  });
});
