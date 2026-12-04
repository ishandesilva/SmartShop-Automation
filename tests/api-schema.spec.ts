import { test, expect } from '../fixtures/api-fixtures';
import { isValidPost } from '../utils/PostSchema';

test.describe('API Schema Validation', () => {

  test('GET - validate post response schema', async ({ api }) => {
    const response = await api.getPost(1);

    expect(response.status()).toBe(200);

    const responseBody: unknown = await response.json();

    expect(isValidPost(responseBody)).toBe(true);

    if (isValidPost(responseBody)) {
      expect(responseBody.id).toBe(1);
      expect(responseBody.userId).toBe(1);
      expect(responseBody.title.length).toBeGreaterThan(0);
      expect(responseBody.body.length).toBeGreaterThan(0);
    }
  });

  test('Schema validator - reject invalid response', () => {
  const invalidPost = {
    userId: 'one',
    id: 1,
    title: 'Test title',
    body: 'Test body',
  };

  expect(isValidPost(invalidPost)).toBe(false);
});

test('Schema validator - reject empty response', () => {
    const emptyResponse = {
    userId: '1',
    id: 1,
    body: 'Test body',
    };

    expect(isValidPost(emptyResponse)).toBe(false);
  });
});