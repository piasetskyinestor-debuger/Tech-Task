export interface ApiObject {
  id: string;
  name: string;
  data: Record<string, unknown> | null;
}

export interface CreateObjectPayload {
  name: string;
  data?: Record<string, unknown>;
}