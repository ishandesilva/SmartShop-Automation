
import { APIRequestContext, APIResponse } from '@playwright/test';

export interface CustomerPayload {
  customerName: string;
  email: string;
  city: string;
}

export class ApiHelper {
  private baseUrl = 'http://127.0.0.1:3000';

  constructor(private request: APIRequestContext) {}

  async createCustomer(data: CustomerPayload): Promise<APIResponse> {
    return await this.request.post(`${this.baseUrl}/api/customers`, {
      data,
    });
  }
}
