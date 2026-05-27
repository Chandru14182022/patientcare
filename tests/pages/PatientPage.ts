import { Page } from '@playwright/test';

export class PatientPage {

  constructor(private page: Page) {}

  // -----------------------------------
  // Launch Application
  // -----------------------------------

  async launchApplication() {

    await this.page.goto(
      'https://dev.onehermes.net/expert/dynamic-form/inHomeCare'
    );

    await this.page.waitForLoadState('networkidle');
  }

  // -----------------------------------
  // @TC_PatientCare_001 - Personal Data
  // -----------------------------------

  async addPersonalData() {

    await this.page.locator(
      '.p-element.primary_btn > app-icon > span > svg > path'
    ).click();

    await this.page.getByRole('textbox', {
      name: 'First Name *'
    }).fill('Testing');

    await this.page.getByRole('textbox', {
      name: 'Last Name *'
    }).fill('care');

    await this.page.getByRole('textbox', {
      name: 'Main Phone *'
    }).fill('8765432190');

    await this.page.locator('#serviceEnd').click();

    await this.page.locator('.p-datepicker-calendar td')
      .filter({ hasText: /^15$/ })
      .first()
      .click({ force: true });

    await this.page.getByText('Select an option').click();

    await this.page.getByText('Insurance').click();

    await this.page.getByText('Save').click();
  }

  // -----------------------------------
  // @TC_PatientCare_002 - Patient Details
  // -----------------------------------

  async updatePatientDetails() {

    await this.page.getByText('3', {
      exact: true
    }).click();

    const patientName =
      this.page.locator("//span[text()='Testing3']");

    await patientName.waitFor();

    await patientName.click();

    await this.page.locator(
      "//tr[.//span[text()='Testing3']]//*[name()='svg']"
    ).first().click();

    await this.page.getByRole('textbox', {
      name: 'Second Phone'
    }).fill('1234567890');

    await this.page.getByRole('textbox', {
      name: 'Email'
    }).fill('chandru28122002@gmail.com');

    await this.page.locator('#pn_id_650')
      .getByText('Select an option')
      .click();

    await this.page.getByText('Active', {
      exact: true
    }).click();

    await this.page.locator('#pn_id_652')
      .getByText('Select an option')
      .click();

    await this.page.getByText('Male', {
      exact: true
    }).click();

    await this.page.getByText('Update').click();
  }

  // -----------------------------------
  // @TC_PatientCare_003 - Add Service
  // -----------------------------------

  async addService() {

    const pageTwo = this.page.getByRole('button', {
      name: '2'
    });

    if (await pageTwo.count() > 0) {

      await pageTwo.first().click();

    } else {

      await this.page.getByText('2', {
        exact: true
      }).first().click();
    }

    await this.page.getByText('Richard')
      .first()
      .click();

    await this.page.getByRole('tab', {
      name: 'Patient Care'
    }).click();

    await this.page.getByRole('button', {
      name: ' Add Service'
    }).click();

   await this.page.getByText(
  'Inhomecare',
  { exact: true }
).click();

await this.page.locator(
  '.cb-service-name'
).filter({
  hasText: 'Supportive Home Care – Homemaking'
}).first().click();

await this.page.getByText('SHCH-001').click();

await this.page.getByRole('button', {
  name: 'Add',
  exact: true
}).click();
  }

  // -----------------------------------
  // @TC_PatientCare_004 - Service Schedule
  // -----------------------------------

  async addServiceSchedule() {

    // Reuse Add Service
    await this.addService();

    // Enable Schedule
    await this.page.locator(
      '.flex > .p-element > .p-checkbox > .p-checkbox-box'
    ).click();

    // Start Date
    await this.page.getByRole('combobox', {
      name: 'mm/dd/yyyy'
    }).first().click();

    await this.page.getByRole('button', {
      name: 'Previous Month'
    }).click();

    await this.page.getByRole('button', {
      name: 'Previous Month'
    }).click();

    await this.page.getByText('1', {
      exact: true
    }).nth(1).click();

    // End Date
    await this.page.getByRole('combobox', {
      name: 'mm/dd/yyyy'
    }).nth(1).click();

    await this.page.getByRole('button', {
      name: 'Next Month'
    }).click();

    await this.page.getByRole('button', {
      name: 'Next Month'
    }).click();

    await this.page.getByText('31', {
      exact: true
    }).click();

    // Units
    await this.page.getByRole('cell', {
      name: '(15 min each)'
    }).getByRole('spinbutton')
      .fill('10');

    // Provider 1
    await this.page.locator('#pn_id_683')
      .getByText('Select provider')
      .click();

    await this.page.getByRole('textbox', {
      name: 'Search provider...'
    }).fill('shanmugavel');

    await this.page.getByText('Shanmugavel B')
      .click();

    // Provider 2
    await this.page.locator(
      '.p-ripple.p-element.ng-tns-c1729407856-133'
    ).click();

    await this.page.getByText('Select provider')
      .click();

    await this.page.getByRole('textbox', {
      name: 'Search provider...'
    }).fill('vasan');

    await this.page.getByText('Vasanthi Kumaran')
      .click();

    // Service Name
    await this.page.getByRole('textbox')
      .first()
      .fill('Single service');

    // Days Selection
    await this.page.getByRole('button', {
      name: 'S'
    }).nth(5).click();

    await this.page.getByRole('button', {
      name: 'M'
    }).click();

    await this.page.getByRole('button', {
      name: 'T',
      exact: true
    }).first().click();

    await this.page.getByRole('button', {
      name: 'W',
      exact: true
    }).click();

    await this.page.getByRole('button', {
      name: 'T',
      exact: true
    }).nth(1).click();

    await this.page.getByRole('button', {
      name: 'F',
      exact: true
    }).click();

    await this.page.getByRole('button', {
      name: 'S',
      exact: true
    }).nth(1).click();

    // Start Time
    await this.page.getByRole('textbox', {
      name: 'HH:MM AM'
    }).first().click();

    await this.page.getByRole('button', {
      name: 'Ok'
    }).click();

    // End Time
    await this.page.getByRole('textbox', {
      name: 'HH:MM AM'
    }).nth(1).click();

    await this.page.locator('div:nth-child(32)')
      .click();

    // Apply Schedule
    await this.page.getByRole('button', {
      name: 'Apply Schedule'
    }).click();
  }
}