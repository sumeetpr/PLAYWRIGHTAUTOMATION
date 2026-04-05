import { test, expect } from '@playwright/test';
import { PageFactory } from '../pageObjects/PageFactory.js';

let webContext;
test.beforeAll( async ({browser})=>{

    const context =await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   const pageFactory = new PageFactory(page);
    await pageFactory.loginPage.login("sumeet.raikwar@gmail.com","Change22");
   await page.locator("div.card-body b").first().waitFor();
   await context.storageState({path : 'state.json'}); //create bew file with all the parameter/sessiondata etc from browser
   webContext= await browser.newContext({storageState: 'state.json'});// create new context with old browser data so that for every test we dont have to login.

})

test('Test all cards ', async () =>{

    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
   await page.locator("div.card-body b").first().waitFor();
   console.log(await page.locator("div.card-body b").allTextContents());

});
