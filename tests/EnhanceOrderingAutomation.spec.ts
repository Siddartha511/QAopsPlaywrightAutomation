import { test, expect } from '@playwright/test';
import { ecommerceUser } from '../test-data/ecommerce';

test('@regression load login page', async ({page}) =>{
    expect(ecommerceUser.username, 'ECOMMERCE_USERNAME is required').toBeTruthy();
    expect(ecommerceUser.password, 'ECOMMERCE_PASSWORD is required').toBeTruthy();

    await page.goto("/client");
    await page.getByPlaceholder("email@example.com").fill(ecommerceUser.username);
    await page.getByPlaceholder("enter your passsword").fill(ecommerceUser.password);
    await page.getByRole("button",{name:"Login"}).click();
    
    await page.waitForLoadState("networkidle");
    await page.locator(".card-body b").first().waitFor();

    await page.locator(".card-body").filter({hasText:"ADIDAS ORIGINAL"}).getByRole("button",{name:"Add to Cart"}).click();
    
    
    await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();
    
    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ADIDAS ORIGINAL")).toBeVisible();

    await page.getByRole("button",{name:"checkout"}).click();

    await page.getByPlaceholder("Select Country").pressSequentially("ind");
    await page.getByRole("button",{name:"India"}).nth(1).click();

    await page.getByText("Place Order").click();
    await expect(page.getByText("Thankyou for the Order")).toBeVisible();
});
