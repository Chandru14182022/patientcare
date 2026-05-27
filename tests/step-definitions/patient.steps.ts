import {
  Given,
  When,
  Then,
  setDefaultTimeout
} from '@cucumber/cucumber';

import { Page } from '@playwright/test';

import { PatientPage }
from '../pages/PatientPage';

setDefaultTimeout(120 * 1000);

// -----------------------------------
// Common Reusable Function
// -----------------------------------

function getPatientPage(context: any): PatientPage {

  const page = context.page as Page;

  if (!context.patientPage) {

    context.patientPage =
      new PatientPage(page);
  }

  return context.patientPage;
}

// -----------------------------------
// @TC_PatientCare_001 - Personal Data
// -----------------------------------

Given(
  'User launches patient application',
  async function () {

    const patientPage =
      getPatientPage(this);

    await patientPage.launchApplication();
  }
);

When(
  'User adds personal data',
  async function () {

    const patientPage =
      getPatientPage(this);

    await patientPage.addPersonalData();
  }
);

Then(
  'Personal data should be saved successfully',
  async function () {

    // Add assertions if needed
  }
);

// -----------------------------------
// @TC_PatientCare_002 - Patient Details
// -----------------------------------

Given(
  'User opens patient details',
  async function () {

    const patientPage =
      getPatientPage(this);

    await patientPage.launchApplication();
  }
);

When(
  'User updates patient details',
  async function () {

    const patientPage =
      getPatientPage(this);

    await patientPage.updatePatientDetails();
  }
);

Then(
  'Patient details should be updated successfully',
  async function () {

    // Add assertions if needed
  }
);

// -----------------------------------
// @TC_PatientCare_003 - Add Service
// -----------------------------------

Given(
  'User opens patient care page',
  async function () {

    const patientPage =
      getPatientPage(this);

    await patientPage.launchApplication();
  }
);

When(
  'User adds service',
  async function () {

    const patientPage =
      getPatientPage(this);

    await patientPage.addService();
  }
);

Then(
  'Service should be added successfully',
  async function () {

    // Add assertions if needed
  }
);

// -----------------------------------
// @TC_PatientCare_004 - Service Schedule
// -----------------------------------

Given(
  'User opens service schedule page',
  async function () {

    const patientPage =
      getPatientPage(this);

    await patientPage.launchApplication();
  }
);

When(
  'User adds service schedule',
  async function () {

    const patientPage =
      getPatientPage(this);

    await patientPage.addServiceSchedule();
  }
);

Then(
  'Service schedule should be added successfully',
  async function () {

    await (this as any).page.pause();

    // Add assertions if needed
  }
);