import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from '@playwright/test';
// @ts-ignore
const fs: any = require('fs');
// @ts-ignore
const path: any = require('path');

setDefaultTimeout(120 * 1000);

const storageRel = 'playwright/.auth/user.json';
const storagePath = path.resolve(storageRel);

let browser: Browser;
let context: BrowserContext;
let page: Page;

Before(async function () {
  // If authenticated storage exists, reuse it; otherwise perform login and save it.
  browser = await chromium.launch({ headless: false });

  if (fs.existsSync(storagePath)) {
    context = await browser.newContext({ storageState: storagePath });
    page = await context.newPage();
  } else {
    context = await browser.newContext();
    page = await context.newPage();

    // Navigate to auth page and sign in (mirrors tests/auth.setup.ts)
    await page.goto('https://test-auth.onehermes.net/realms/expert/protocol/openid-connect/auth?client_id=superpower-web&redirect_uri=https%3A%2F%2Fdev.onehermes.net%2Fexpert%2F&state=e40a5035-a7ca-4eda-895c-2f016bfc0355&response_mode=fragment&response_type=code&scope=openid&nonce=f704dfb1-40ac-44a1-8e33-5c7961595558');

    await page.fill('#username', 'johndavis@gmail.com');
    await page.fill('#password', 'johndavi@gmail.com');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // wait for redirect / app load
    await page.waitForLoadState('networkidle');

    // Ensure folder exists
    fs.mkdirSync(path.dirname(storagePath), { recursive: true });
    await context.storageState({ path: storagePath });
  }

  // expose to step definitions via World
  // @ts-ignore
  this.browser = browser;
  // @ts-ignore
  this.context = context;
  // @ts-ignore
  this.page = page;
});

After(async function () {
  try {
    if (context) await context.close();
  } catch (e) {
    // ignore
  }
  try {
    if (browser) await browser.close();
  } catch (e) {
    // ignore
  }
});
