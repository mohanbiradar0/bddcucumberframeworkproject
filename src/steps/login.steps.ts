import{ Given, When, Then } from '@cucumber/cucumber';
import {expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage';
import { CustomWorld } from '../support/world';

let loginPage: LoginPage;

Given('I am on the login page', async function (this: CustomWorld) {
 loginPage= new LoginPage(this.page);
 await loginPage.navigateoLoginPage();
});

When('I enter username {string}', async function (this: CustomWorld, username: string) {
  await loginPage.enterUsername(username);
});

When('I enter password {string}', async function (this: CustomWorld,   password: string) {
  await loginPage.enterPassword(password);
});

When('I click the login button', async function (this: CustomWorld) {
  await loginPage.clickLogin();
});

Then('I should see inventory page', async function (this: CustomWorld) {
  const isInventoryVisible= await loginPage.isInventoryVisible();
  expect(isInventoryVisible).toBeTruthy();
});

