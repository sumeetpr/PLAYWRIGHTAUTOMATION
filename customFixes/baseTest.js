import { test as base } from '@playwright/test';

export const customTest = base.extend({
    loginData: async ({}, use) => {
        await use({
            username: "sumeet.raikwar@gmail.com",
            password: "Change22",
            productName: "ZARA COAT 3"
        });
    }
});