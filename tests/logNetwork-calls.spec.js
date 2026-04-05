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

test('@api Log call request and response call data', async ({ page }) => {
    // Here we are intercepting the response and modify it and send it back.

    page.on('request', request => {
        console.log("Request calls",request.url())
    });
  page.on('response', response => {
        console.log("Response calls", response.url(),
    response.status())
    });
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