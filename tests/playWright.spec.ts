import { test, expect } from '@playwright/test';
import { ecommerceUser, practiceUser, registrationUser } from '../test-data/ecommerce';

test('page Playwright test', async ({browser}) => 
    {
         const context = await browser.newContext();
         const page = await context.newPage();
         await page.goto("https://hotstar.com");

          console.log(await page.title());
    });

test('playwright page load', async ({browser}) =>
{
    expect(practiceUser.username, 'PRACTICE_USERNAME is required').toBeTruthy();
    expect(practiceUser.password, 'PRACTICE_PASSWORD is required').toBeTruthy();
    const context = await  browser.newContext();
    const page = await context.newPage();
   await page.goto("/loginpagePractise/");
            
    await page.locator("#username").fill(practiceUser.username);
    await page.locator("#password").fill(practiceUser.password);

    await page.locator("[type='checkbox']").click();
    await page.locator("#signInBtn").click();
    await expect(page.locator("[href*='documents-request']")).toHaveAttribute("class","blinkingText");

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.locator("[href*='documents-request']").click()
  ])

  const text = (await newPage.locator("p.im-para.red").textContent()) || '';
  console.log(text);
  const arrayText = text.split("@");
  const word = arrayText[1].split(" ");
  console.log(word[0]);
    

});

test('load login page', async ({page}) =>{
    expect(registrationUser.firstName, 'TEST_FIRST_NAME is required').toBeTruthy();
    expect(registrationUser.lastName, 'TEST_LAST_NAME is required').toBeTruthy();
    expect(registrationUser.email, 'ECOMMERCE_USERNAME is required').toBeTruthy();
    expect(registrationUser.mobile, 'TEST_PHONE is required').toBeTruthy();
    expect(registrationUser.password, 'ECOMMERCE_PASSWORD is required').toBeTruthy();
    await page.goto("/client/#/auth/login");
    await page.locator("[name='login']").click();
    console.log(await page.locator(".invalid-feedback ").first().textContent());
    console.log(await page.locator(".invalid-feedback ").nth(1).textContent());

    await page.locator("[class='btn1']").click();
    await page.locator("#firstName").fill(registrationUser.firstName);
    await page.locator("#lastName").fill(registrationUser.lastName);
    await page.locator("#userEmail").fill(registrationUser.email);
    await page.locator("#userMobile").fill(registrationUser.mobile);
    await page.locator("[formcontrolname='occupation']").selectOption({label: 'Student'});
    await page.locator("[value='Male']").click();
    await page.locator("#userPassword").fill(registrationUser.password)
    await page.locator("#confirmPassword").fill(registrationUser.password)
    await page.locator("[type='checkbox']").click();
    await page.locator("#login").click()
    await page.locator("[class='login-wrapper-footer-text']").click();
    await page.locator("#userEmail").fill(ecommerceUser.username);
    await page.locator("#userPassword").fill(ecommerceUser.password);
    await page.locator("#login").click();
    const detail = await page.locator(".card-body b").nth(0).textContent();
    const all_deatils = await page.locator(".card-body b").allTextContents();
    console.log(detail);
    console.log(all_deatils);

});
