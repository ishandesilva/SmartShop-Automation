
import { test, expect } from '../fixtures/api-fixtures';

test.describe('API CRUD tests', () => {

  test('GET - retrieve posts by user ID', async ({ api }) => {
    const response = await api.getPostsByUserId(1);

    expect(response.status()).toBe(200);

    const posts = await response.json();

    expect(posts.length).toBeGreaterThan(0);

    for (const post of posts) {
      expect(post.userId).toBe(1);
    }
  });

  test('POST - create a post', async ({ api }) => {
    const newPost = {
      userId: 1,
      title: 'QA Automation',
      body: 'Testing POST request',
    };

    const response = await api.createPost(newPost);

    expect(response.status()).toBe(201);

    const result = await response.json();

    expect(result.title).toBe(newPost.title);
    expect(result.body).toBe(newPost.body);
  });

  test('PUT - replace a post', async ({ api }) => {
    const updatedPost = {
      userId: 1,
      title: 'Updated QA Title',
      body: 'Updated QA Description',
    };

    const response = await api.updatePost(1, updatedPost);

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(result.title).toBe(updatedPost.title);
    expect(result.body).toBe(updatedPost.body);
  });

  test('PATCH - update only the title', async ({ api }) => {
    const response = await api.patchPost(1, {
      title: 'Partially Updated Title',
    });

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(result.title).toBe('Partially Updated Title');
  });

  test('DELETE - delete a post', async ({ api }) => {
    const response = await api.deletePost(1);

    expect(response.status()).toBe(200);
  });

  test('POST - create a post with invalid data', async ({ api }) => {
    const invalidPost = {
      userId: 999999, 
      title: 'test', 
      body: 'Testing invalid POST request',
      expectedStatus: 201, 
    };

    const response = await api.createPost(invalidPost);

    expect(response.status()).toBe(invalidPost.expectedStatus);
  });

  test.only('Retrieve a post by ID', async ({ api }) => {
    const response = await api.getPostsByUserId(2);

    expect(response.status()).toBe(200);

    const posts = await response.json();
    expect(posts.length).toBeGreaterThan(0);
    for (const post of posts) {
      expect(post.userId).toBe(2);
    }
  });
});
