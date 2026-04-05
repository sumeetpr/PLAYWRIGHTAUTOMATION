import { test, expect } from '@playwright/test';
// page/browser come from fixtures; no need for require

test('the login and checkout product', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("sumeet.raikwar@gmail.com");
    await page.locator("#userPassword").fill("Change22");
    await page.locator("#login").click();

    const [newpage] = Promise.all([
        context.waitForEvent('page'),
        page.locator("#login").click()
    ])
   await newpage.waitForLoadState();

});