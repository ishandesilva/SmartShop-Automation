import { test as base, expect } from '@playwright/test';
import { ApiHelper } from '../utils/ApiHelper';
import { CustomerDbHelper } from '../utils/CustomerDbHelper';

type IntegrationFixtures = {
  api: ApiHelper;
  db: CustomerDbHelper;
};

export const test = base.extend<IntegrationFixtures>({
  api: async ({ request }, use) => {
    const apiHelper = new ApiHelper(request);
    await use(apiHelper);
  },

  db: async ({}, use) => {
    const dbHelper = new CustomerDbHelper();

    await use(dbHelper);

    await dbHelper.cleanup(); // Ensure cleanup after tests
  },
});
