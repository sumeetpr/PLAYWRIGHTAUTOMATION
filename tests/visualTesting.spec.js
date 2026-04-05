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

test('Verify visuals of page', async ({ page }) => {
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
    expect(await page.screenshot()).toMatchSnapshot('productpage.png');
    

});