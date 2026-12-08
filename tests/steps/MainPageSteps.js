import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import MainPage from '../pages/MainPage.js';

Given('the main page is open', async function () {
  const mainPage = await this.getPage(MainPage);
  await mainPage.waitForPageToLoad();
});

When('I click the {string} button', async function (linkName) {
  const mainPage = await this.getPage(MainPage);
  await mainPage.clickButton(linkName);
});

Then('I verify the text', async function () {
  const mainPage = await this.getPage(MainPage); 
  const text = await mainPage.verifyText();
  expect (await text).toEqual("Woof!");
});