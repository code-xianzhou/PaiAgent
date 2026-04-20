import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Add user ID header for requests
api.interceptors.request.use((config) => {
  const userId = localStorage.getItem('userId') || '1';
  config.headers['X-User-Id'] = userId;
  return config;
});

export interface ApiRes<T> {
  code: number;
  message: string;
  data: T;
}

// Auth
export const authApi = {
  login: (username: string, password: string) =>
    api.post<ApiRes<{ userId: number; username: string; nickname: string }>>('/auth/login', { username, password }),
  register: (username: string, password: string) =>
    api.post<ApiRes<{ userId: number; username: string }>>('/auth/register', { username, password }),
};

// Workflow
export interface WorkflowDTO {
  id: string;
  name: string;
  nodesJson: string;
  edgesJson: string;
  createdAt: string;
  updatedAt: string;
}

export const workflowApi = {
  list: () => api.get<ApiRes<WorkflowDTO[]>>('/workflows'),
  get: (id: string) => api.get<ApiRes<WorkflowDTO>>(`/workflows/${id}`),
  save: (data: { id?: string; name: string; nodesJson: string; edgesJson: string }) =>
    api.post<ApiRes<WorkflowDTO>>('/workflows', data),
  delete: (id: string) => api.delete<ApiRes<void>>(`/workflows/${id}`),
  run: (workflowId: string, input: string) =>
    api.post<ApiRes<Record<string, unknown>>>('/workflows/run', { workflowId, input }),
  runDraft: (nodesJson: string, edgesJson: string, input: string) =>
    api.post<ApiRes<Record<string, unknown>>>('/workflows/run-draft', { nodesJson, edgesJson, input }),
};

export default api;
