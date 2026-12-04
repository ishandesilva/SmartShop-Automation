import { test, expect } from '@playwright/test';
import { ApiClient } from '../utils/ApiClient';

test('GET post - verify response', async ({ request }) => {
  const api = new ApiClient(request);

  const response = await api.getPost(1);

  expect(response.status()).toBe(200);

  const post = await response.json();

  expect(post.id).toBe(1);
  expect(post.userId).toBe(1);
  expect(post.title).toBeTruthy();
  expect(post.body).toBeTruthy();
});

test('POST post - verify response', async ({ request }) => {
  const api = new ApiClient(request);

  const newPost = {
    userId: 1,
    title: 'Playwright Framework',
    body: 'Reusable API automation',
  };

  const response = await api.createPost(newPost);

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.title).toBe(newPost.title);
  expect(responseBody.body).toBe(newPost.body);
});