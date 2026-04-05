import { test, expect } from '@playwright/test';
import { execPath } from 'node:process';
import { PageFactory } from '../pageObjects/PageFactory.js';
import loginData from '../data/loginTestData.json' assert { type: 'json' };
import { customTest } from '../customFixes/baseTest.js';   // <–– replaced require
const dataSet = JSON.parse(JSON.stringify(loginData));
let pageFactory;

test.describe.configure({'mode': 'parallel'})
test('the first test case', async ({browser}) =>{

   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://www.google.com/");
   await page.title();
   await expect(page).toHaveTitle("Google");

});

test('the second test case', async ({page}) =>{

   await page.goto("https://google.com/");
   await page.title();
   await expect(page).toHaveTitle("Google");

});

test('Login test', async ({page}) =>{

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   
   await page.locator("#username").fill("sumeet");
   await page.locator("#username").fill("sumeet");

   await page.locator("#password").fill("sumeet");
   await page.locator("#signInBtn").click();
   console.log(await page.locator("div[style*='block']").textContent());
   await expect(page.locator("div[style*='block']")).toContainText("Incorrect username/password.");

});   



test('Login test 2', async ({page}) =>{
 pageFactory = new PageFactory(page);
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await pageFactory.loginPage.login("sumeet.raikwar@gmail.com", "Change22")
   console.log(await page.locator("div.card-body b").first().textContent()); // textContent have auto wait
   console.log(await page.locator("div.card-body b").nth(2).textContent());
   console.log(await page.locator("div.card-body b").allTextContents()); //this method does not have auto waiting feature

}); 

test('Login test 3', async ({page}) =>{

   pageFactory = new PageFactory(page);
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await pageFactory.loginPage.login("sumeet.raikwar@gmail.com", "Change22")
   await page.locator("#userEmail").fill("sumeet.raikwar@gmail.com");
   await page.locator("#userPassword").fill("Change22");
   await page.locator("#login").click();
//    await page.waitForLoadState('networkidle'); // waiting for all the netword to get completed. But some it will work or sometime not - intead better to use waitFor()
   await page.locator("div.card-body b").first().waitFor();
   console.log(await page.locator("div.card-body b").allTextContents()); //this method does not have auto waiting feature

}); 

test('Login test checkbox radio button check', async ({page}) =>{

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   
   await page.locator("#username").fill("sumeet");
   await page.locator("#password").fill("sumeet");
   await page.locator("select.form-control").selectOption("consult");
   await page.locator("span.radiotextsty").last().click();
   await page.locator("#okayBtn").click();
   await page.locator("span.radiotextsty").last().isChecked();
   await expect(page.locator("span.radiotextsty").last().isChecked()).toBeTruthy();

   await page.locator("#terms").click();
   await page.locator("#terms").uncheck();
   await expect(page.locator("span.radiotextsty").last().isChecked()).toBeTruthy();

});  

test('Handle new page window', async ({browser}) =>{

   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   
   const documentlink = page.locator('a[href="https://rahulshettyacademy.com/documents-request"]');

   const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      documentlink.click()
   ])   

   const text = await newPage.locator("p.im-para.red").textContent();
   newPage.close();
   const domain = text.split('@')[1].split(' ')[0];
   await page.locator("#username").fill(domain);

});  


test('Login test add checkout pay and order', async ({page}) =>{

   const pageFactory = new PageFactory(page);
   const productName = "ZARA COAT 3";
  
   const selectCountry = page.locator("input[placeholder='Select Country']");
   const placeOrder = page.locator('.actions a.action__submit');
   const thankyouMessage = page.locator(".hero-primary");
   const orderIdLocator = page.locator("td.em-spacer-1 label.ng-star-inserted");
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");


   await pageFactory.loginPage.login("sumeet.raikwar@gmail.com","Change22" );
await pageFactory.dashboardPage.searchProductAndAddToCart(productName);
   await pageFactory.dashboardPage.navigateToCart();
    await page.locator(".subtotal button[type='button']").click();
    
    await selectCountry.pressSequentially("ind");
    await page.getByText(" India", {exact : true}).click();
    await placeOrder.click();
    await expect(thankyouMessage).toHaveText("Thankyou for the order.")
    const orderId = await orderIdLocator.textContent();
    console.log(orderId.trim().split('|')[1]);

    await page.getByRole("button", {hasText : "ORDERS"}).nth(1).click();
    const orderRows = page.locator("tbody tr") 
    

   
}); 

for(const data of dataSet){


test(`Login test add checkout pay and order A ${data.productName}`, async ({page}) =>{

   const pageFactory = new PageFactory(page);

   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

   await pageFactory.loginPage.login(data.username,data.password );
   await pageFactory.dashboardPage.searchProductAndAddToCart(data.productName);
   await pageFactory.dashboardPage.navigateToCart();
   
   // go to checkout / order review
   await pageFactory.cartPage.goToCheckout();

   // use OrdersReviewPage to select country and submit
   await pageFactory.ordersReviewPage.searchCountryAndSelect("ind", "India");
   const orderIdFull = await pageFactory.ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderIdFull.trim().split('|')[1]);

   // navigate to orders and verify / open the order via OrdersHistoryPage
   await pageFactory.dashboardPage.navigateToOrders();
   await pageFactory.ordersHistoryPage.searchOrderAndSelect(orderIdFull);
   const orderDetailsId = (await pageFactory.ordersHistoryPage.getOrderId()).trim();
   expect(orderDetailsId).toContain(orderIdFull.trim().split('|')[1].trim());

});
}

customTest(`Login test add checkout pay and order B`, async ({page,loginData }) =>{

   const pageFactory = new PageFactory(page);

   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await console.log(loginData.productName)
   await pageFactory.loginPage.login(loginData.username,loginData.password );
   await pageFactory.dashboardPage.searchProductAndAddToCart(loginData.productName);
   await pageFactory.dashboardPage.navigateToCart();
   
   // go to checkout / order review
   await pageFactory.cartPage.goToCheckout();

   // use OrdersReviewPage to select country and submit
   await pageFactory.ordersReviewPage.searchCountryAndSelect("ind", "India");
   const orderIdFull = await pageFactory.ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderIdFull.trim().split('|')[1]);

   // navigate to orders and verify / open the order via OrdersHistoryPage
   await pageFactory.dashboardPage.navigateToOrders();
   await pageFactory.ordersHistoryPage.searchOrderAndSelect(orderIdFull);
   const orderDetailsId = (await pageFactory.ordersHistoryPage.getOrderId()).trim();
   expect(orderDetailsId).toContain(orderIdFull.trim().split('|')[1].trim());

});

test('Use of getByLabel, Role, filter', async ({page}) =>{

   await page.goto("https://rahulshettyacademy.com/angularpractice/");
   
   await page.getByLabel("Check me out if you Love IceCreams!").click();
   await page.getByLabel("Gender").selectOption("Female");
   await page.getByLabel("Employed").click();
   await page.getByPlaceholder("Password").fill("abc123");
   await page.getByRole("button", {name : 'Submit'}).click();
   await page.getByRole("link", {name: 'Shop'}).click();
   await page.locator("app-card").filter({hasText : "iphone X"}).getByRole("button").click();
   
  

});