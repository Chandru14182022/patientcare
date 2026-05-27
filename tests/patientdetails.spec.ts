import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://dev.onehermes.net/expert/dynamic-form/inHomeCare');
  await page.waitForLoadState('networkidle');
  await page.locator('button').filter({ hasText: '2' }).click();
  await page.getByText('Hariharan').first().click();
  await page.waitForLoadState('networkidle');

  await page.locator('.edr-edit-corner > .p-element > app-icon > span > svg').first().click();
  await page.waitForLoadState('networkidle');

  await page.getByRole('textbox', { name: 'Second Phone' }).fill('1234567890');
  await page.getByRole('textbox', { name: 'Email' }).fill('chandru28122002@gmail.com');

  // ✅ Status — exact match prevents hitting "Inactive"
  await page.locator('label').filter({ hasText: 'Status' }).locator('..').locator('.p-dropdown').click();
  await page.waitForSelector('.p-dropdown-panel', { state: 'visible' });
  await page.locator('.p-dropdown-panel .p-dropdown-item').getByText('Active', { exact: true }).click();

  // ✅ Sex
  await page.locator('label').filter({ hasText: 'Sex' }).locator('..').locator('.p-dropdown').click();
  await page.waitForSelector('.p-dropdown-panel', { state: 'visible' });
  await page.locator('.p-dropdown-panel .p-dropdown-item').getByText('Male', { exact: true }).click();

  // ✅ Inquiry Date
  await page.getByRole('combobox', { name: 'Inquiry Date' }).click();
  await page.getByText('26').nth(5).click();

  // ✅ Service Start
  await page.getByRole('combobox', { name: 'Service Start *' }).click();
  await page.getByText('27').nth(1).click();

  // ✅ Date of Birth
  await page.getByRole('combobox', { name: 'Date of Birth *' }).click();
  await page.getByText('5').nth(5).click();

  await page.getByRole('textbox', { name: 'Assessment' }).fill('pending');
  await page.locator('.p-checkbox-box').first().click();

  await page.getByRole('textbox', { name: 'Diagnosis/Code' }).fill('67567564');
  await page.getByRole('textbox', { name: 'Med Record # *' }).fill('1234321');
  await page.getByRole('textbox', { name: 'Accounting ID' }).fill('098765432');


  await page.getByRole('textbox', { name: 'Referral #' }).fill('chandru');
  await page.locator('.p-element.ng-untouched > .p-checkbox > .p-checkbox-box').click();
  await page.getByRole('textbox', { name: 'SSN *' }).fill('123-45-6789');
  await page.getByRole('textbox', { name: 'EVV ID *' }).fill('123123132');
  await page.getByRole('textbox', { name: 'Weight' }).fill('70');

  // ✅ Team
  await page.locator('label').filter({ hasText: 'Team' }).locator('..').locator('.p-dropdown').click();
  await page.waitForSelector('.p-dropdown-panel', { state: 'visible' });
  await page.locator('.p-dropdown-panel .p-dropdown-item').getByText('Team E', { exact: true }).click();

  await page.getByText('Update').click();
});