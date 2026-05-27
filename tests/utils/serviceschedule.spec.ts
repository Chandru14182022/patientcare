import { test, expect } from '@playwright/test';

test('Schedule Service', async ({ page }) => {
  await page.goto('https://dev.onehermes.net/expert/dynamic-form/inHomeCare');
  await page.locator('button').filter({ hasText: '2' }).click();
  await page.getByText('Hariharan').first().click();
  await page.getByRole('tab', { name: 'Patient Care' }).click();
  await page.getByRole('button', { name: ' Add Service' }).click();

  await page.getByText('Inhomecare', { exact: true }).click();
  await page.getByText('Supportive HomeCare', { exact: false }).click();
  await page.getByText('SHCA-001', { exact: true }).click();
  await page.getByRole('button', { name: 'Add', exact: true }).click();

  await page.locator('.flex > .p-element > .p-checkbox > .p-checkbox-box').click();

  // ✅ Start date
  await page.getByRole('combobox', { name: 'mm/dd/yyyy' }).first().click();
  await page.locator('.p-datepicker:not(.p-datepicker-inline) td span')
    .getByText('1', { exact: true }).first().click();

  // ✅ End date
  await page.getByRole('combobox', { name: 'mm/dd/yyyy' }).nth(1).click();
  await page.locator('.p-datepicker:not(.p-datepicker-inline) td span')
    .getByText('15', { exact: true }).first().click();

  // ✅ Scroll after date selection
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollBy(0, 400));

  // ✅ Spinbutton
  await page.getByRole('cell', { name: '(15 min each)' })
    .getByRole('spinbutton').scrollIntoViewIfNeeded();
  await page.getByRole('cell', { name: '(15 min each)' })
    .getByRole('spinbutton').fill('15');

  // ✅ Provider 1
  await page.getByText('Select provider').first().scrollIntoViewIfNeeded();
  await page.getByText('Select provider').first().click();
  await page.getByRole('textbox', { name: 'Search provider...' }).fill('john');
  await page.getByLabel('John Davis').getByText('John Davis').click();

  // ✅ Provider 2
  await page.getByText('Select provider').scrollIntoViewIfNeeded();
  await page.getByText('Select provider').click();
  await page.getByRole('textbox', { name: 'Search provider...' }).fill('vas');
  await page.getByText('Vasanthi Kumaran').click();

  // ✅ Repeat On day buttons
  const repeatOn = page.locator('.scheduling-section');
  await repeatOn.scrollIntoViewIfNeeded();
  const dayButtons = repeatOn.locator('button.p-button');
  await dayButtons.getByText('S', { exact: true }).first().click();
  await dayButtons.getByText('M', { exact: true }).click();
  await dayButtons.getByText('T', { exact: true }).first().click();
  await dayButtons.getByText('W', { exact: true }).click();
  await dayButtons.getByText('T', { exact: true }).nth(1).click();
  await dayButtons.getByText('F', { exact: true }).click();
  await dayButtons.getByText('S', { exact: true }).nth(1).click();

 // ✅ Start Time — click hour 8, then minute 00, then OK
  const startTime = page.getByRole('textbox', { name: 'HH:MM AM' }).first();
  await startTime.scrollIntoViewIfNeeded();
  await startTime.click();
  await page.waitForTimeout(500);

  // Click hour 8 on clock face
  await page.locator('.clock-face__number--outer span').getByText('8', { exact: true }).click({ force: true });
  await page.waitForTimeout(300);

  // Click minute 00 on clock face (top of clock)
  await page.locator('.clock-face__number--outer span').getByText('00', { exact: true }).click({ force: true });
  await page.waitForTimeout(300);
  await page.getByRole('button', { name: 'OK' }).click();
  await page.waitForTimeout(300);

  // ✅ End Time — click hour 9, then minute 00, then OK
  const endTime = page.getByRole('textbox', { name: 'HH:MM AM' }).nth(1);
  await endTime.scrollIntoViewIfNeeded();
  await endTime.click();
  await page.waitForTimeout(500);

  // Click hour 9 on clock face
  await page.locator('.clock-face__number--outer span').getByText('9', { exact: true }).click({ force: true });
  await page.waitForTimeout(300);

  // Click minute 00 on clock face
  await page.locator('.clock-face__number--outer span').getByText('00', { exact: true }).click({ force: true });
  await page.waitForTimeout(300);
  await page.getByRole('button', { name: 'OK' }).click();
  await page.waitForTimeout(300);
  // ✅ Apply Schedule
  await page.getByRole('button', { name: 'Apply Schedule' }).scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Apply Schedule' }).click();
  await page.waitForLoadState('networkidle');
});