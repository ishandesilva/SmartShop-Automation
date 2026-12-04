
import {
  APIRequestContext,
  APIResponse,
} from '@playwright/test';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  private getAuthHeaders(): Record<string, string> {
    const token = (globalThis as typeof globalThis & {
      process?: { env?: Record<string, string | undefined> };
    }).process?.env?.API_TOKEN;

    return {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }

  // GET: Retrieve one post
  async getPost(postId: number): Promise<APIResponse> {
    return this.request.get(`/posts/${postId}`, {
      headers: this.getAuthHeaders(),
    });
  }

  // GET: Retrieve posts using a query parameter
  async getPostsByUserId(userId: number): Promise<APIResponse> {
    return this.request.get('/posts', {
      params: { userId },
      headers: this.getAuthHeaders(),
    });
  }

  // POST: Create a post
  async createPost(data: {
    userId: number;
    title: string;
    body: string;
  }): Promise<APIResponse> {
    return this.request.post('/posts', {
      data,
      headers: this.getAuthHeaders(),
    });
  }

  // PUT: Replace a post
  async updatePost(
    postId: number,
    data: { userId: number; title: string; body: string }
  ): Promise<APIResponse> {
    return this.request.put(`/posts/${postId}`, {
      data,
      headers: this.getAuthHeaders(),
    });
  }

  // PATCH: Partially update a post
  async patchPost(
    postId: number,
    data: { title?: string; body?: string }
  ): Promise<APIResponse> {
    return this.request.patch(`/posts/${postId}`, {
      data,
      headers: this.getAuthHeaders(),
    });
  }

  // DELETE: Delete a post
  async deletePost(postId: number): Promise<APIResponse> {
    return this.request.delete(`/posts/${postId}`, {
      headers: this.getAuthHeaders(),
    });
  }
}
