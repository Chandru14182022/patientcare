import { defineConfig } from '@playwright/test';

export default defineConfig({

  timeout: 60000,

  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },

    {
      name: 'chromium',

      use: {
        browserName: 'chromium',
        storageState: 'playwright/.auth/user.json',
      },

      dependencies: ['setup'],
    },
  ],
});