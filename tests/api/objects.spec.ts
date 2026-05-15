import { test, expect } from '@playwright/test';
import { ApiClient } from '../../src/utils/apiClient';
import { API_OBJECT_DATA } from '../../src/data/testData';
import { ApiObject } from '../../src/interfaces/api.interface';

test.describe('Restful API - /objects', () => {

  let apiClient: ApiClient;
  let createdObjectId: string;

  test.beforeEach(({ request }) => {
    apiClient = new ApiClient(request);
  });

  // ── GET ────────────────────────────────────────────────────────────────────

  test.describe('GET /objects', () => {

    test('should return list of objects', async () => {
      const objects = await apiClient.getAllObjects();

      expect(Array.isArray(objects)).toBe(true);
      expect(objects.length).toBeGreaterThan(0);
    });

    test('each object should have id and name', async () => {
      const objects = await apiClient.getAllObjects();

      for (const obj of objects) {
        expect(obj).toHaveProperty('id');
        expect(obj).toHaveProperty('name');
      }
    });

    test('should return object by id', async ({ request }) => {
      const objects = await apiClient.getAllObjects();
      const firstId = objects[0].id;

      const object = await apiClient.getObjectById(firstId);

      expect(object.id).toBe(firstId);
      expect(object.name).not.toBe('');
    });

    test('should return 404 for non-existing id', async ({ request }) => {
      await apiClient.getObjectExpectNotFound('non-existing-id-99999');
    });

  });

  // ── POST ───────────────────────────────────────────────────────────────────

  test.describe('POST /objects', () => {

    test('should create object with full data', async () => {
      const payload = API_OBJECT_DATA.laptop;
      const created = await apiClient.createObject(payload);

      expect(created.id).toBeDefined();
      expect(created.name).toBe(payload.name);
      expect(created.data).toMatchObject(payload.data!);

      createdObjectId = created.id;
    });

    test('should create object with minimal data', async () => {
      const payload = API_OBJECT_DATA.minimal;
      const created = await apiClient.createObject(payload);

      expect(created.id).toBeDefined();
      expect(created.name).toBe(payload.name);
    });

    test('created object should be retrievable by id', async () => {
      const payload = API_OBJECT_DATA.phone;
      const created = await apiClient.createObject(payload);

      const fetched = await apiClient.getObjectById(created.id);

      expect(fetched.id).toBe(created.id);
      expect(fetched.name).toBe(payload.name);
    });

  });

  test.describe('DELETE /objects', () => {

    test('should delete created object', async ({ request }) => {
      const created = await request.post('/objects', {
        data: { name: 'Object to delete' },
      });
      const body = await created.json();
      const id = body.id;

      const deleted = await request.delete(`/objects/${id}`);
      expect(deleted.status()).toBe(200);
    });

    test('deleted object should not be in list', async ({ request }) => {
      const created = await request.post('/objects', {
        data: { name: 'Object to remove from list' },
      });
      const body = await created.json();
      const id = body.id;

      await request.delete(`/objects/${id}`);

      const list = await request.get('/objects');
      const objects = await list.json();
      const found = objects.find((o: { id: string }) => o.id === id);
      expect(found).toBeUndefined();
    });

  });

  test.describe('Negative cases', () => {

    test('POST without name field returns error', async ({ request }) => {
      const response = await request.post('/objects', {
        data: { data: { year: 2024 } },
      });
      expect(response.status()).not.toBe(200);
    });

    test('POST with empty name — api accepts but returns 200', async ({ request }) => {
      const response = await request.post('/objects', {
        data: { name: '', data: { year: 2024 } },
      });
      // this api does not validate empty name — documenting actual behaviour
      expect([200, 400, 422]).toContain(response.status());
    });

    test('GET with invalid id format returns 4xx', async ({ request }) => {
      const response = await request.get('/objects/!!invalid--id!!');
      expect(response.status()).toBeGreaterThanOrEqual(400);
    });

    test('GET with very long id returns 4xx', async ({ request }) => {
      const longId = 'a'.repeat(500);
      const response = await request.get(`/objects/${longId}`);
      expect(response.status()).toBeGreaterThanOrEqual(400);
    });

    test('DELETE already deleted object returns 4xx', async ({ request }) => {
      const created = await request.post('/objects', {
        data: { name: 'Object to delete twice' },
      });
      const body = await created.json();
      const id = body.id;

      await request.delete(`/objects/${id}`);

      const secondDelete = await request.delete(`/objects/${id}`);
      expect(secondDelete.status()).toBeGreaterThanOrEqual(400);
    });

    test('DELETE non-existing object returns 4xx', async ({ request }) => {
      const response = await request.delete('/objects/non-existing-99999');
      expect(response.status()).toBeGreaterThanOrEqual(400);
    });

  });

});