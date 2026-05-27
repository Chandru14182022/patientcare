import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';

setDefaultTimeout(60 * 1000);

let browser: Browser;
let page: Page;

Given('User launches application', async function () {

  browser = await chromium.launch({
    headless: false
  });

  page = await browser.newPage();

  await page.goto('https://dev.onehermes.net/expert/');
});

When('User enters username and password', async function () {

  await page.locator('#username')
    .fill('johndavis@gmail.com');

  await page.locator('#password')
    .fill('johndavi@gmail.com');
});

When('User clicks Sign In button', async function () {

  await page.getByRole('button', {
    name: 'Sign In'
  }).click();
});

Then('User should login successfully', async function () {

  await page.waitForLoadState('networkidle');

  await page.pause();

  await browser.close();
});