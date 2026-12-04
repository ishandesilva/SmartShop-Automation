import { expect, test } from '@playwright/test';

test('POST post - verify request payload', async ({ request }) => {
  const requestBody = {
    userId: 1,
    title: 'Playwright API Test',
    body: 'Learning API automation'
  };

  const response = await request.post(
    'https://jsonplaceholder.typicode.com/posts',
    {
      data: requestBody
    }
  );

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.title).toBe(requestBody.title);
  expect(responseBody.body).toBe(requestBody.body);
  expect(responseBody.userId).toBe(requestBody.userId);
  expect(responseBody.id).toBeTruthy();
});