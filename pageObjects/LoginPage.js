import { expect } from '@playwright/test';

export class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = this.page.locator("#userEmail");
        this.password = this.page.locator("#userPassword");
        this.loginButton = this.page.locator("#login");
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}

export default LoginPage;