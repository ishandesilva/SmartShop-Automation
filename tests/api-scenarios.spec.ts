import { test, expect } from '../fixtures/api-fixtures';
import {
  positiveScenarios,
  negativeScenarios,
} from '../test-data/api-scenario-data';

test.describe('Positive API scenarios', () => {

  for (const data of positiveScenarios) {
    test(`GET post ${data.postId} - valid ID`, async ({ api }) => {
      const response = await api.getPost(data.postId);

      expect(response.status()).toBe(200);

      const post = await response.json();

      expect(post.id).toBe(data.postId);
      expect(post.title).toBeTruthy();
      expect(post.body).toBeTruthy();
    });

    test(`GET post ${data.postId} - valid ID with query params`, async ({ api }) => {
      const response = await api.getPost(data.postId);
      expect(response.status()).toBe(200);
      const post = await response.json();
      expect(post.id).toBe(data.postId);
      expect(post.title).toBeTruthy();
      expect(post.body).toBeTruthy();
    });
  }

});

test.describe('Negative API scenarios', () => {

  for (const data of negativeScenarios) {
    test(`GET post ${data.postId} - invalid ID`, async ({ api }) => {
      const response = await api.getPost(data.postId);

      expect(response.status()).toBe(404);
    });

    test(`GET post ${data.postId} - invalid ID with query params`, async ({ api }) => {
      const response = await api.getPost(data.postId);
      expect(response.status()).toBe(404);
    });
  }

});