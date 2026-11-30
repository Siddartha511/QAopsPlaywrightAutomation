import type { Page } from '@playwright/test';
import { CartPage } from './CartPage';
import { Dashboard } from './Dashboard';
import { LoginPage } from './LoginPage';
import { MyOrdersPage } from './MyOrdersPage';
import { OrderVerification } from './OrderVerification';

export class POmanager{
    private readonly loginpage: LoginPage;
    private readonly dashboard: Dashboard;
    private readonly cartpage: CartPage;
    private readonly myorderpage: MyOrdersPage;
    private readonly orderverification: OrderVerification;

    constructor(private readonly page: Page){
        this.loginpage = new LoginPage(page);
        this.dashboard = new Dashboard(page);
        this.cartpage = new CartPage(page);
        this.myorderpage = new MyOrdersPage(page);
        this.orderverification = new OrderVerification(page);
    }

    getCartPage(){
        return this.cartpage;
    }
    getDashboard(){
        return this.dashboard;
    }
    getLoginPage(){
        return this.loginpage;
    }
    getMyOrderPage(){
        return this.myorderpage;
    }
    getOrderVerification(){
        return this.orderverification;
    }
}