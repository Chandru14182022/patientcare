import { test, expect } from '@playwright/test';

test('User adds service', async ({ page }) => {

  // Directly open application
  await page.goto('https://dev.onehermes.net/expert/dynamic-form/inHomeCare');
  await page.locator('button').filter({ hasText: '2' }).click();
  await page.getByText('Testing').first().click();
  await page.getByRole('tab', { name: 'Patient Care' }).click();
  await page.getByRole('button', { name: ' Add Service' }).click();
  await page.getByText('Inhomecare', { exact: true }).click();
  await page.getByText('Supportive Home Care –  Attendant Care', { exact: true }).click();
  await page.getByText('SHCH-001', { exact: true }).click();
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await page.pause();
});