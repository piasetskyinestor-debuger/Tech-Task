import { APIRequestContext, expect } from '@playwright/test';
import { ApiObject, CreateObjectPayload } from '../interfaces/api.interface';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async getAllObjects(): Promise<ApiObject[]> {
    const response = await this.request.get('/objects');
    expect(response.status()).toBe(200);
    return response.json();
  }

  async getObjectById(id: string): Promise<ApiObject> {
    const response = await this.request.get(`/objects/${id}`);
    expect(response.status()).toBe(200);
    return response.json();
  }

  async createObject(payload: CreateObjectPayload): Promise<ApiObject> {
    const response = await this.request.post('/objects', { data: payload });
    expect(response.status()).toBe(200);
    return response.json();
  }

  async deleteObject(id: string): Promise<void> {
    const response = await this.request.delete(`/objects/${id}`);
    expect(response.status()).toBe(200);
  }

  async getObjectExpectNotFound(id: string): Promise<void> {
    const response = await this.request.get(`/objects/${id}`);
    expect(response.status()).toBe(404);
  }
}