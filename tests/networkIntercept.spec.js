import { test, expect, request } from '@playwright/test';
import { ApiUtils } from '../utils/ApiUtils.js';

const loginPayload = { userEmail: "sumeet.raikwar@gmail.com", userPassword: "Change22" };
const orderPayload = { orders: [{ country: "India", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
let noOrdersResponse = { data: [], message: "No Orders" };
let orderId;
let token;
let apiUtil;

test.beforeAll(async () => {

    const apiContext = await request.newContext();
    apiUtil = new ApiUtils(apiContext);
    token = await apiUtil.getToken(loginPayload)

})

test('Verify on orders message', async ({ page }) => {
    // Here we are intercepting the response and modify it and send it back.
    const orderRows = await page.locator("tbody tr");
    page.addInitScript(value => {

        window.localStorage.setItem('token', value)

    }, token);

    const apiContext = await request.newContext();
    apiUtil = new ApiUtils(apiContext);
    orderId = await apiUtil.createOrder(token, orderPayload);

    await page.goto("https://rahulshettyacademy.com/client/");
    
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",

        async route => {
            const body = await JSON.stringify(noOrdersResponse);
            await route.fulfill(
                {
                    body: body
                });
        });
    await page.getByRole("button", { hasText: "ORDERS" }).nth(1).click();
    expect(await page.locator(".mt-4").textContent()).toBe(" You have No Orders to show at this time. Please Visit Back Us ");


});

test('@api Verify error for accessing others orders', async ({ page }) => {
    // Here we are modifying the api url before hitting it.
    const orderRows = await page.locator("tbody tr");
    page.addInitScript(value => {

        window.localStorage.setItem('token', value)

    }, token);

    const apiContext = await request.newContext();
    apiUtil = new ApiUtils(apiContext);
    orderId = await apiUtil.createOrder(token, orderPayload);
    await console.log(orderId);
    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByRole("button", { hasText: "ORDERS" }).nth(1).click();

    for (let index = 0; index < await orderRows.count(); index++) {
       
        if (await orderRows.nth(index).locator("th").textContent() === orderId) {
            
             await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
             route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=69772c2dc941646b7ab9339b" }));
             await orderRows.nth(index).getByRole("button", { name: "View" }).click();
            
            break;
        }
    }
    expect(await page.locator(".email-wrapper p").textContent()).toBe("You are not authorize to view this order");
    

});