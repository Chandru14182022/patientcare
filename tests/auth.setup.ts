import { test as setup } from '@playwright/test';

setup('authenticate', async ({ page }) => {
  
  await page.goto('https://test-auth.onehermes.net/realms/expert/protocol/openid-connect/auth?client_id=superpower-web&redirect_uri=https%3A%2F%2Fdev.onehermes.net%2Fexpert%2F&state=e40a5035-a7ca-4eda-895c-2f016bfc0355&response_mode=fragment&response_type=code&scope=openid&nonce=f704dfb1-40ac-44a1-8e33-5c7961595558');

  // Enter Email
  await page.locator('#username').fill('johndavis@gmail.com');

  // Enter Password
  await page.locator('#password').fill('johndavi@gmail.com');

  // Click Sign In
  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.waitForTimeout(5000);

await page.context().storageState({
  path: 'playwright/.auth/user.json',
});

});