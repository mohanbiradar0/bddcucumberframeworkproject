import { Page } from '@playwright/test';

export class LoginPage { 
    
    constructor(private page: Page) {}

    private locators= { 
        username: '#user-name',
        password: '#password',
        loginButton: '#login-button',
        inventory: '#inventory_container'
    }

async navigateoLoginPage() {
    await this.page.goto('https://www.saucedemo.com/', {waitUntil: 'load'});


}
async enterUsername(username: string){
    await this.page.locator(this.locators.username).fill(username);
}
async enterPassword(password: string){
    await this.page.locator(this.locators.password).fill(password);
}   
async clickLogin(){
    await this.page.locator(this.locators.loginButton).click();
}
async isInventoryVisible(): Promise<boolean> {
    const inventory = this.page.locator(this.locators.inventory).first();
    await inventory.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    return await inventory.isVisible();

}

}
