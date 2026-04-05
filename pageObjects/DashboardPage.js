import { expect } from '@playwright/test';

export class DashboardPage {
    constructor(page) {
        this.page = page;
        this.productCard = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
        this.cartButton = page.locator("button[routerlink='/dashboard/cart']");
        this.successMessage = page.locator("#toast-container");

    }

    async searchProductAndAddToCart(productName) {
        await this.productCard.nth(0).waitFor();
        const count = await this.productCard.count();
        for (let index = 0; index < count; index++) {
            if (await this.productCard.nth(index).locator("b").textContent() === productName) {

                await this.productCard.nth(index).locator("button").last().click();
                break;
            }
        }
        await this.cartButton.click();
        await this.page.locator(".cart .cartSection h3").waitFor();
    }

    async navigateToOrders() {
        await this.orders.click();

    }


    async navigateToCart() {
        await this.cart.click();
        await this.page.locator(".cart .cartSection h3").waitFor();
    }
}

export default DashboardPage;