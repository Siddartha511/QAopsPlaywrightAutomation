import type { Page } from '@playwright/test';

export class LoginPage {
    readonly username;
    readonly password;
    readonly signInbutton;

    constructor(private readonly page: Page) {
        this.username = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.signInbutton = page.locator("#login");
    }
    async goTo() {
        await this.page.goto('/client');
    }
    async login(username: string, password: string) {

        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInbutton.click();
        await this.page.waitForLoadState("networkidle");
    }
}
