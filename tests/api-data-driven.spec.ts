import { test, expect } from '../fixtures/api-fixtures';
import { postTestData } from '../test-data/api-test-data';

test.describe('Data-Driven API Testing', () => {

  for (const data of postTestData) {

    test(`GET post ${data.postId} - validate response`, async ({ api }) => {

      const response = await api.getPost(data.postId);

      expect(response.status()).toBe(200);

      const post = await response.json();

      expect(post.id).toBe(data.postId);
      expect(post.userId).toBe(data.expectedUserId);
      expect(post.title).toBeTruthy();
      expect(post.body).toBeTruthy();

    });

  }

});