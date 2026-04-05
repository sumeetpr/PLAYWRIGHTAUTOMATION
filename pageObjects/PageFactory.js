import { LoginPage } from './LoginPage.js';
import { DashboardPage } from './DashboardPage.js';
import { CartPage } from './CartPage.js';
import { OrdersReviewPage } from './OrdersReviewPage.js';
import { OrdersHistoryPage } from './OrdersHistoryPage.js';

/**
 * @class PageFactory
 */
export class PageFactory {
  constructor(page) {
    this.page = page;
  }

  /** @returns {LoginPage} */
  get loginPage() {
    return this._loginPage ??= new LoginPage(this.page);
  }

  /** @returns {DashboardPage} */
  get dashboardPage() {
    return this._dashboardPage ??= new DashboardPage(this.page);
  }

  /** @returns {CartPage} */
  get cartPage() {
    return this._cartPage ??= new CartPage(this.page);
  }

  /** @returns {OrdersReviewPage} */
  get ordersReviewPage() {
    return this._ordersReviewPage ??= new OrdersReviewPage(this.page);
  }

  /** @returns {OrdersHistoryPage} */
  get ordersHistoryPage() {
    return this._ordersHistoryPage ??= new OrdersHistoryPage(this.page);
  }

  static create(name, page) {
    switch (name) {
      case 'login':
        return new LoginPage(page);
      case 'dashboard':
        return new DashboardPage(page);
      case 'cart':
        return new CartPage(page);
      case 'ordersReview':
        return new OrdersReviewPage(page);
      case 'ordersHistory':
        return new OrdersHistoryPage(page);
    }
  }
}

export default PageFactory;
