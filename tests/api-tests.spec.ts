    import { test, expect } from '@playwright/test';

test('GET post - verify response', async ({ request }) => {
  // const response = await request.get(
  //   'https://jsonplaceholder.typicode.com/posts/1'

  const response = await request.get('/posts/1');

  // Verify HTTP status
  expect(response.status()).toBe(200);

  // Read response body
  const post = await response.json();

  // Verify response fields
  expect(post.id).toBe(1);
  expect(post.userId).toBe(1);
  expect(post.title).toBeTruthy();
  expect(post.body).toBeTruthy();
});
test('GET invalid post - verify 404', async ({ request }) => {
  // const response = await request.get(
  //   'https://jsonplaceholder.typicode.com/posts/999999'
  // );

  const response = await request.get('/posts/999999');

  expect(response.status()).toBe(404);
});
