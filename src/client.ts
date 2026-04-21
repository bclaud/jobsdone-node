import {
  CronJob,
  CronJobCreateRequest,
  CronJobUpdateRequest,
  User,
  UserCreateRequest,
  EnqueueRequest,
  ObanJob,
  EnqueueResponseData,
  UserStatsResponseData,
  ValidationErrors,
  ModelError,
  CronJobsResponse,
  CronJobResponse,
  ObanJobsResponse,
  ObanJobResponse,
  UserResponse,
  UserStatsResponse,
  EnqueueResponse,
} from './generated/index.js';

export interface ClientConfig {
  apiKey: string;
  baseUrl?: string;
}

function isValidationError(err: unknown): err is ValidationErrors {
  return err !== null && typeof err === 'object' && 'errors' in err;
}

function isModelError(err: unknown): err is ModelError {
  return err !== null && typeof err === 'object' && 'error' in err && !('errors' in err);
}

export class JobsDoneClient {
  private apiKey: string;
  private baseUrl: string;

  constructor(config: ClientConfig) {
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl ?? 'https://jobsdone.claudlabs.com';
  }

  private async request<T>(
    method: string,
    path: string,
    body?: unknown
  ): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'X-API-Key': this.apiKey,
    };

    const options: RequestInit = {
      method,
      headers,
    };

    if (body !== undefined) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    const data = await response.json();

    if (!response.ok) {
      if (isValidationError(data)) {
        const messages = Object.entries(data.errors)
          .map(([field, errors]) => `${field}: ${(errors as string[]).join(', ')}`)
          .join('; ');
        throw new Error(`Validation error: ${messages}`);
      }
      if (isModelError(data)) {
        throw new Error(data.error);
      }
      throw new Error(`API error: ${response.status}`);
    }

    return (data as { data: T }).data;
  }

  async createUser(name: string): Promise<User> {
    const request: UserCreateRequest = { name };
    const response = await this.request<UserResponse>('POST', '/api/users', request);
    return response.data;
  }

  async getMe(): Promise<User> {
    const response = await this.request<UserResponse>('GET', '/api/users/me');
    return response.data;
  }

  async getStats(): Promise<UserStatsResponseData> {
    const response = await this.request<UserStatsResponse>('GET', '/api/users/me/stats');
    return response.data;
  }

  async listCrons(): Promise<CronJob[]> {
    const response = await this.request<CronJob[]>('GET', '/api/crons');
    return response;
  }

  async createCron(data: CronJobCreateRequest): Promise<CronJob> {
    const response = await this.request<CronJob>('POST', '/api/crons', data);
    return response;
  }

  async getCron(logicId: string): Promise<CronJob> {
    const response = await this.request<CronJob>('GET', `/api/crons/${encodeURIComponent(logicId)}`);
    return response;
  }

  async updateCron(logicId: string, data: CronJobUpdateRequest): Promise<CronJob> {
    const response = await this.request<CronJob>('PATCH', `/api/crons/${encodeURIComponent(logicId)}`, data);
    return response;
  }

  async deleteCron(logicId: string): Promise<void> {
    await this.request<void>('DELETE', `/api/crons/${encodeURIComponent(logicId)}`);
  }

  async pauseCron(logicId: string): Promise<CronJob> {
    const response = await this.request<CronJob>('PATCH', `/api/crons/${encodeURIComponent(logicId)}/pause`);
    return response;
  }

  async resumeCron(logicId: string): Promise<CronJob> {
    const response = await this.request<CronJob>('PATCH', `/api/crons/${encodeURIComponent(logicId)}/resume`);
    return response;
  }

  async enqueue(data: EnqueueRequest): Promise<EnqueueResponseData> {
    const response = await this.request<EnqueueResponseData>('POST', '/api/enqueue', data);
    return response;
  }

  async listJobs(): Promise<ObanJob[]> {
    const response = await this.request<ObanJob[]>('GET', '/api/jobs');
    return response;
  }

  async getJob(logicId: string): Promise<ObanJob> {
    const response = await this.request<ObanJob>('GET', `/api/jobs/${encodeURIComponent(logicId)}`);
    return response;
  }

  async cancelJob(logicId: string): Promise<void> {
    await this.request<void>('DELETE', `/api/jobs/${encodeURIComponent(logicId)}`);
  }
}

export function createClient(config: ClientConfig): JobsDoneClient {
  return new JobsDoneClient(config);
}
