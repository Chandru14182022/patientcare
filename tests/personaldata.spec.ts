import { test, expect } from '@playwright/test';

test('User adds personal data', async ({ page }) => {

  // Directly open application
  await page.goto('https://dev.onehermes.net/expert/dynamic-form/inHomeCare');

  await page.locator('.p-element.primary_btn > app-icon > span > svg > path').click();

  await page.getByRole('textbox', { name: 'First Name *' }).fill('Hariharan');

  await page.getByRole('textbox', { name: 'Last Name *' }).fill('care');

  await page.getByRole('textbox', { name: 'Main Phone *' }).fill('8765432190');

  await page.locator('#serviceEnd').click();

  await page.locator('.p-datepicker-calendar td')
  .filter({ hasText: /^15$/ })
  .first()
  .click({ force: true });

  await page.getByText('Select an option').click();

  await page.getByText('Insurance').click();

  await page.getByText('Save').click();

});