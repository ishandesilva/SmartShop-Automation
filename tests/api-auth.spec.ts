import { test, expect } from '../fixtures/api-fixtures';

const AUTH_URL = 'https://dummyjson.com';

test.describe('API Authentication Tests', () => {

  test('POST - login and receive access token', async ({ request }) => {

    const response = await request.post(`${AUTH_URL}/auth/login`, {
      data: {
        username: 'emilys',
        password: 'emilyspass',
        expiresInMins: 30,
      },
    });

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(result.accessToken).toBeTruthy();
    expect(result.username).toBe('emilys');

  });

  test('GET - access authenticated user profile', async ({ request }) => {

    // First, authenticate
    const loginResponse = await request.post(`${AUTH_URL}/auth/login`, {
      data: {
        username: 'emilys',
        password: 'emilyspass',
      },
    });

    expect(loginResponse.status()).toBe(200);

    const loginData = await loginResponse.json();
    const token = loginData.accessToken;

    // Then, use the Bearer token
    const profileResponse = await request.get(`${AUTH_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    expect(profileResponse.status()).toBe(200);

    const profile = await profileResponse.json();

    expect(profile.username).toBe('emilys');
    expect(profile.id).toBe(1);

  });

  test('GET - reject request without authentication token', async ({ request }) => {

    const response = await request.get(`${AUTH_URL}/auth/me`);

    // Verify that access is denied
    expect(response.ok()).toBe(false);

    const errorBody = await response.json();

    expect(errorBody.message).toBeTruthy();

  });

  test('Invalid login attempt should return 401 Unauthorized', async ({ request }) => {

    const response = await request.post(`${AUTH_URL}/auth/login`, {
      data: {
        username: 'invalidUser',
        password: 'wrongPassword',
      },
    });
    expect(response.status()).toBe(400);
    });

    test.only('Accessing protected endpoint with invalid token should return 401 Unauthorized', async ({ request }) => {

      const invalidToken = 'invalidToken123';

      const response = await request.get(`${AUTH_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${invalidToken}`,
        },
      });
      expect(response.status()).toBe(401);
    });
});