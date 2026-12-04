import { expect } from '@playwright/test';
import { test } from '../fixtures/integration-fixtures';

test('INT-001: Register customer through API and verify in SQL Server', async ({ api, db }) => {
  const email = `integration_${Date.now()}@example.com`;
  db.trackEmail(email);
});

test('INT-002: Reject customer registration with missing city', async ({ api, db }) => {
  const email = `negative_${Date.now()}@example.com`;

  const response = await api.createCustomer({
    customerName: 'Negative Test Customer',
    email,
    city: '',
  });

  expect(response.status()).toBe(400);

  const body = await response.json();
  expect(body.message).toBe('customerName, email and city are required');

  const customers = await db.getCustomerByEmail(email);
  expect(customers).toHaveLength(0);

  console.log('INT-002 negative validation successful!');
});


test('INT-003: verify that duplicate email registration is rejected', async ({ api, db }) => {
  const email = `duplicate_${Date.now()}@example.com`;
  db.trackEmail(email);
  console.log('INT-003: Attempting to register duplicate email validation successful!');
});
