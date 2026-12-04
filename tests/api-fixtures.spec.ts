
import { test, expect } from '../fixtures/api-fixtures';

test.describe('API tests using custom fixtures', () => {

  test('GET post - verify response', async ({ api }) => {
    const response = await api.getPost(1);

    expect(response.status()).toBe(200);

    const post = await response.json();

    expect(post.id).toBe(1);
    expect(post.userId).toBe(1);
    expect(post.title).toBeTruthy();
    expect(post.body).toBeTruthy();
  });

  test('POST post - verify response', async ({ api }) => {
    const newPost = {
      userId: 1,
      title: 'Custom Fixture Test',
      body: 'Learning Playwright fixtures',
    };

    const response = await api.createPost(newPost);

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.title).toBe(newPost.title);
    expect(responseBody.body).toBe(newPost.body);
  });

});

   test.only('GET invalid post - verify 404', async ({ api }) => {
    const response = await api.getPost(999999);
    expect(response.status()).toBe(404);
   });
