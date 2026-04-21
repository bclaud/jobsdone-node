/**
 * Jobs Done SDK — Testing Utilities
 *
 * Provides `createMockClient()` for writing unit tests without making real HTTP
 * calls. The mock satisfies the same interface as the real client returned by
 * `createClient()`, records every call for assertion, and ships with sensible
 * stub defaults for every method.
 *
 * No external dependencies — works with any test runner (Jest, Vitest, Node
 * test runner, etc.).
 *
 * @example
 * ```typescript
 * import { createMockClient } from 'jobsdone-sdk';
 *
 * const mock = createMockClient({
 *   createCron: async () => ({ logicId: 'my-cron', name: 'My Cron', ... }),
 * });
 *
 * await myService.scheduleCron(mock);
 *
 * console.assert(mock.calls.createCron.length === 1);
 * console.assert(mock.calls.createCron[0][0].logicId === 'my-cron');
 * ```
 */

import type { JobsDoneClient } from './client.js';
import {
  CronJob,
  CronJobCreateRequest,
  CronJobUpdateRequest,
  EnqueueRequest,
  EnqueueResponseData,
  EnqueueResponseDataStateEnum,
  ObanJob,
  ObanJobStateEnum,
  User,
  UserStatsResponseData,
} from './generated/index.js';

// ---------------------------------------------------------------------------
// Public interface — extracted from the real client so both satisfy it
// ---------------------------------------------------------------------------

/**
 * The public interface shared by the real `JobsDoneClient` and `MockJobsDoneClient`.
 * Accept this type in your application code to make it testable.
 *
 * @example
 * ```typescript
 * import type { IJobsDoneClient } from 'jobsdone-sdk';
 *
 * async function scheduleReport(client: IJobsDoneClient) {
 *   return client.createCron({ ... });
 * }
 * ```
 */
export type IJobsDoneClient = Pick<
  JobsDoneClient,
  | 'createUser'
  | 'getMe'
  | 'getStats'
  | 'listCrons'
  | 'createCron'
  | 'getCron'
  | 'updateCron'
  | 'deleteCron'
  | 'pauseCron'
  | 'resumeCron'
  | 'enqueue'
  | 'listJobs'
  | 'getJob'
  | 'cancelJob'
>;

// ---------------------------------------------------------------------------
// Call-tracking types
// ---------------------------------------------------------------------------

/**
 * Records every invocation of each client method.
 * Each entry is a tuple of the arguments passed to that call.
 *
 * @example
 * ```typescript
 * mock.calls.createCron[0]   // arguments of the first createCron call
 * mock.calls.createCron[0][0] // first argument (CronJobCreateRequest)
 * ```
 */
export interface MockClientCalls {
  createUser: [name: string][];
  getMe: [][];
  getStats: [][];
  listCrons: [][];
  createCron: [data: CronJobCreateRequest][];
  getCron: [logicId: string][];
  updateCron: [logicId: string, data: CronJobUpdateRequest][];
  deleteCron: [logicId: string][];
  pauseCron: [logicId: string][];
  resumeCron: [logicId: string][];
  enqueue: [data: EnqueueRequest][];
  listJobs: [][];
  getJob: [logicId: string][];
  cancelJob: [logicId: string][];
}

// ---------------------------------------------------------------------------
// Mock client type — interface + call tracking
// ---------------------------------------------------------------------------

/**
 * A mock client that satisfies `IJobsDoneClient` and additionally exposes a
 * `calls` object for asserting that methods were invoked with the right args.
 */
export type MockJobsDoneClient = IJobsDoneClient & {
  /** Per-method call history. Each entry is the tuple of arguments passed. */
  calls: MockClientCalls;
};

// ---------------------------------------------------------------------------
// Stub defaults
// ---------------------------------------------------------------------------

const NOW = new Date('2024-01-01T00:00:00.000Z');

function stubCronJob(overrides: Partial<CronJob> = {}): CronJob {
  const cron = new CronJob();
  cron.id = 1;
  cron.logicId = 'stub-cron';
  cron.name = 'Stub Cron';
  cron.cronExpression = '* * * * *';
  cron.webhookUrl = 'https://example.com/webhook';
  cron.active = true;
  cron.body = null;
  cron.maxAttempts = 3;
  cron.userId = 1;
  cron.insertedAt = NOW;
  cron.updatedAt = NOW;
  return Object.assign(cron, overrides);
}

function stubObanJob(overrides: Partial<ObanJob> = {}): ObanJob {
  const job = new ObanJob();
  job.id = 1;
  job.logicId = 'stub-job';
  job.state = ObanJobStateEnum.Available;
  job.queue = 'default';
  job.worker = 'JobsDone.Worker';
  job.args = {};
  job.meta = {};
  job.errors = [];
  job.attempt = 0;
  job.maxAttempts = 3;
  job.insertedAt = NOW;
  job.scheduledAt = NOW;
  job.attemptedAt = null;
  job.completedAt = null;
  job.cancelledAt = null;
  job.discardedAt = null;
  return Object.assign(job, overrides);
}

function stubUser(overrides: Partial<User> = {}): User {
  const user = new User();
  user.id = 1;
  user.name = 'Stub User';
  user.apiKey = 'stub-api-key-00000000';
  user.insertedAt = NOW;
  return Object.assign(user, overrides);
}

function stubEnqueueResponseData(
  overrides: Partial<EnqueueResponseData> = {}
): EnqueueResponseData {
  const data = new EnqueueResponseData();
  data.id = 1;
  data.logicId = 'stub-job';
  data.state = EnqueueResponseDataStateEnum.Available;
  return Object.assign(data, overrides);
}

function stubUserStatsResponseData(): UserStatsResponseData {
  const stats = new UserStatsResponseData();
  const overall = {
    available: 0,
    cancelled: 0,
    completed: 0,
    discarded: 0,
    executing: 0,
    retryable: 0,
    scheduled: 0,
    successRate: null,
    total: 0,
    totalCrons: 0,
    totalJobs: 0,
    completedJobs: 0,
  } as unknown as UserStatsResponseData['overall'];
  stats.overall = overall;
  stats.crons = [];
  stats.user = stubUser();
  return stats;
}

// ---------------------------------------------------------------------------
// Overrides type — partial map of method implementations
// ---------------------------------------------------------------------------

/**
 * Optional overrides for `createMockClient`. Provide async functions for the
 * methods you want to control; all others fall back to sensible stubs.
 */
export type MockClientOverrides = {
  [K in keyof IJobsDoneClient]?: IJobsDoneClient[K];
};

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------

/**
 * Creates a mock Jobs Done client for use in unit tests.
 *
 * All methods default to returning sensible stub values. Pass `overrides` to
 * control what specific methods return.
 *
 * Call history is recorded on `mock.calls.<methodName>` as an array of
 * argument tuples — one entry per invocation.
 *
 * @example
 * ```typescript
 * import { createMockClient } from 'jobsdone-sdk';
 *
 * const mock = createMockClient({
 *   listCrons: async () => [],
 *   createCron: async (data) => ({
 *     ...stubCronDefaults,
 *     logicId: data.logicId,
 *     name: data.name,
 *   }),
 * });
 *
 * await myService.run(mock);
 *
 * console.assert(mock.calls.createCron.length === 1);
 * ```
 */
export function createMockClient(
  overrides: MockClientOverrides = {}
): MockJobsDoneClient {
  const calls: MockClientCalls = {
    createUser: [],
    getMe: [],
    getStats: [],
    listCrons: [],
    createCron: [],
    getCron: [],
    updateCron: [],
    deleteCron: [],
    pauseCron: [],
    resumeCron: [],
    enqueue: [],
    listJobs: [],
    getJob: [],
    cancelJob: [],
  };

  function wrap<TArgs extends unknown[], TReturn>(
    name: keyof MockClientCalls,
    defaultImpl: (...args: TArgs) => Promise<TReturn>,
    override?: (...args: TArgs) => Promise<TReturn>
  ): (...args: TArgs) => Promise<TReturn> {
    return async (...args: TArgs): Promise<TReturn> => {
      // Record the call — cast needed because each entry type is a specific tuple
      (calls[name] as unknown[]).push(args);
      const impl = override ?? defaultImpl;
      return impl(...args);
    };
  }

  const mock: MockJobsDoneClient = {
    calls,

    createUser: wrap(
      'createUser',
      async (name: string) => stubUser({ name }),
      overrides.createUser as ((name: string) => Promise<User>) | undefined
    ),

    getMe: wrap(
      'getMe',
      async () => stubUser(),
      overrides.getMe as (() => Promise<User>) | undefined
    ),

    getStats: wrap(
      'getStats',
      async () => stubUserStatsResponseData(),
      overrides.getStats as
        | (() => Promise<UserStatsResponseData>)
        | undefined
    ),

    listCrons: wrap(
      'listCrons',
      async () => [],
      overrides.listCrons as (() => Promise<CronJob[]>) | undefined
    ),

    createCron: wrap(
      'createCron',
      async (data: CronJobCreateRequest) =>
        stubCronJob({
          logicId: data.logicId,
          name: data.name,
          cronExpression: data.cronExpression,
          webhookUrl: data.webhookUrl,
          body: data.body ?? null,
          maxAttempts: data.maxAttempts ?? 3,
        }),
      overrides.createCron as
        | ((data: CronJobCreateRequest) => Promise<CronJob>)
        | undefined
    ),

    getCron: wrap(
      'getCron',
      async (logicId: string) => stubCronJob({ logicId }),
      overrides.getCron as ((logicId: string) => Promise<CronJob>) | undefined
    ),

    updateCron: wrap(
      'updateCron',
      async (logicId: string, data: CronJobUpdateRequest) =>
        stubCronJob({ logicId, ...data }),
      overrides.updateCron as
        | ((logicId: string, data: CronJobUpdateRequest) => Promise<CronJob>)
        | undefined
    ),

    deleteCron: wrap(
      'deleteCron',
      async (_logicId: string) => undefined,
      overrides.deleteCron as
        | ((logicId: string) => Promise<void>)
        | undefined
    ),

    pauseCron: wrap(
      'pauseCron',
      async (logicId: string) => stubCronJob({ logicId, active: false }),
      overrides.pauseCron as
        | ((logicId: string) => Promise<CronJob>)
        | undefined
    ),

    resumeCron: wrap(
      'resumeCron',
      async (logicId: string) => stubCronJob({ logicId, active: true }),
      overrides.resumeCron as
        | ((logicId: string) => Promise<CronJob>)
        | undefined
    ),

    enqueue: wrap(
      'enqueue',
      async (data: EnqueueRequest) =>
        stubEnqueueResponseData({ logicId: data.logicId }),
      overrides.enqueue as
        | ((data: EnqueueRequest) => Promise<EnqueueResponseData>)
        | undefined
    ),

    listJobs: wrap(
      'listJobs',
      async () => [],
      overrides.listJobs as (() => Promise<ObanJob[]>) | undefined
    ),

    getJob: wrap(
      'getJob',
      async (logicId: string) => stubObanJob({ logicId }),
      overrides.getJob as ((logicId: string) => Promise<ObanJob>) | undefined
    ),

    cancelJob: wrap(
      'cancelJob',
      async (_logicId: string) => undefined,
      overrides.cancelJob as
        | ((logicId: string) => Promise<void>)
        | undefined
    ),
  };

  return mock;
}
