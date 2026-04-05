import { test, expect, request } from '@playwright/test';
import { ApiUtils } from '../utils/ApiUtils.js';
import { PageFactory } from '../pageObjects/PageFactory.js';

const loginPayload = { userEmail: "sumeet.raikwar@gmail.com", userPassword: "Change22" };
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
let orderId;
let token;
let apiUtil;
let pageFactory;
test.beforeAll(async () => {

    const apiContext = await request.newContext();
    apiUtil = new ApiUtils(apiContext);
    token = await apiUtil.getToken(loginPayload);


})

test('@api Create order by api and check orders view page', async ({ page }) => {

    pageFactory = new PageFactory(page);

    page.addInitScript(value => {

        window.localStorage.setItem('token', value)

    }, token);

    const apiContext = await request.newContext();
    apiUtil = new ApiUtils(apiContext);
    orderId = await apiUtil.createOrder(token, orderPayload);

    await page.goto("https://rahulshettyacademy.com/client/");
    await pageFactory.dashboardPage.navigateToOrders();
    await pageFactory.ordersHistoryPage.searchOrderAndSelect(orderId);

});