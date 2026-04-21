/**
 * Jobs Done SDK — Testing with createMockClient
 *
 * This example shows how to use `createMockClient` to write unit tests for
 * application code that depends on the Jobs Done SDK — without making any
 * real HTTP calls.
 *
 * The mock:
 *   - Satisfies the same TypeScript interface as the real client
 *   - Returns sensible stub values by default
 *   - Accepts per-method overrides for fine-grained control
 *   - Records every call on `mock.calls.<methodName>` for assertions
 *
 * Works with any test runner: Jest, Vitest, Node built-in test runner, etc.
 *
 * Run this file directly to see the output:
 *   npx tsx examples/testing-mock.ts
 */

import { createMockClient } from '../src/index.js';
import type { IJobsDoneClient } from '../src/index.js';

// ---------------------------------------------------------------------------
// Example application code under test
// ---------------------------------------------------------------------------

/**
 * A simple service that uses the Jobs Done client.
 * It accepts IJobsDoneClient so it can be tested with the mock.
 */
async function setupDailyReports(client: IJobsDoneClient): Promise<{
  cronLogicId: string;
  jobLogicId: string;
}> {
  // Create a recurring cron job
  const cron = await client.createCron({
    logicId: 'daily-report',
    name: 'Daily Report',
    cronExpression: '0 9 * * 1-5',
    webhookUrl: 'https://example.com/webhooks/report',
    maxAttempts: 3,
  });

  // Immediately enqueue a one-off job to send the first report now
  const job = await client.enqueue({
    logicId: 'daily-report-initial',
    description: { type: 'initial_report', cronId: cron.logicId },
  });

  return { cronLogicId: cron.logicId, jobLogicId: job.logicId };
}

// ---------------------------------------------------------------------------
// Test helpers (inline — replace with your test runner's assert/expect)
// ---------------------------------------------------------------------------

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(`Assertion failed: ${message}`);
  console.log(`  ✓ ${message}`);
}

function assertEqual<T>(actual: T, expected: T, message: string): void {
  assert(
    JSON.stringify(actual) === JSON.stringify(expected),
    `${message} (got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)})`
  );
}

// ---------------------------------------------------------------------------
// Test 1: Default stubs — no overrides needed
// ---------------------------------------------------------------------------

async function testDefaultStubs() {
  console.log('\nTest 1: Default stubs');

  const mock = createMockClient();

  const result = await setupDailyReports(mock);

  // The stub default for createCron echoes back the logicId from the request
  assertEqual(result.cronLogicId, 'daily-report', 'cron logicId matches request');
  assertEqual(result.jobLogicId, 'daily-report-initial', 'job logicId matches request');

  // Call tracking: each method was called exactly once
  assert(mock.calls.createCron.length === 1, 'createCron called once');
  assert(mock.calls.enqueue.length === 1, 'enqueue called once');

  // Inspect the arguments that were passed
  const cronArgs = mock.calls.createCron[0][0];
  assertEqual(cronArgs.logicId, 'daily-report', 'createCron received correct logicId');
  assertEqual(cronArgs.cronExpression, '0 9 * * 1-5', 'createCron received correct expression');

  const enqueueArgs = mock.calls.enqueue[0][0];
  assertEqual(enqueueArgs.logicId, 'daily-report-initial', 'enqueue received correct logicId');
}

// ---------------------------------------------------------------------------
// Test 2: Custom overrides — control what each method returns
// ---------------------------------------------------------------------------

async function testCustomOverrides() {
  console.log('\nTest 2: Custom overrides');

  const mock = createMockClient({
    createCron: async (data) => {
      // Simulate the server assigning a different internal ID
      return {
        id: 42,
        logicId: data.logicId,
        name: data.name,
        cronExpression: data.cronExpression,
        webhookUrl: data.webhookUrl,
        active: true,
        body: null,
        maxAttempts: data.maxAttempts ?? 3,
        userId: 99,
        insertedAt: new Date('2024-06-01T00:00:00Z'),
        updatedAt: new Date('2024-06-01T00:00:00Z'),
      } as import('../src/generated/index.js').CronJob;
    },

    enqueue: async () => {
      throw new Error('Quota exceeded');
    },
  });

  // createCron should use our override
  const cron = await mock.createCron({
    logicId: 'test-cron',
    name: 'Test',
    cronExpression: '* * * * *',
    webhookUrl: 'https://example.com/hook',
  });
  assertEqual(cron.id, 42, 'override returned custom id');
  assertEqual(cron.userId, 99, 'override returned custom userId');

  // enqueue should throw our custom error
  let threw = false;
  try {
    await mock.enqueue({ logicId: 'x', description: {} });
  } catch (err) {
    threw = true;
    assert(
      err instanceof Error && err.message === 'Quota exceeded',
      'enqueue threw the overridden error'
    );
  }
  assert(threw, 'enqueue threw as expected');

  // Both calls were still recorded
  assert(mock.calls.createCron.length === 1, 'createCron call recorded');
  assert(mock.calls.enqueue.length === 1, 'enqueue call recorded (even on throw)');
}

// ---------------------------------------------------------------------------
// Test 3: Verifying methods that return void (deleteCron, cancelJob)
// ---------------------------------------------------------------------------

async function testVoidMethods() {
  console.log('\nTest 3: Void methods (deleteCron, cancelJob)');

  const mock = createMockClient();

  await mock.deleteCron('my-cron');
  await mock.cancelJob('my-job');

  assert(mock.calls.deleteCron.length === 1, 'deleteCron called once');
  assertEqual(mock.calls.deleteCron[0][0], 'my-cron', 'deleteCron received correct logicId');

  assert(mock.calls.cancelJob.length === 1, 'cancelJob called once');
  assertEqual(mock.calls.cancelJob[0][0], 'my-job', 'cancelJob received correct logicId');
}

// ---------------------------------------------------------------------------
// Test 4: Multiple calls accumulate in call history
// ---------------------------------------------------------------------------

async function testCallAccumulation() {
  console.log('\nTest 4: Call accumulation');

  const mock = createMockClient();

  await mock.getCron('cron-a');
  await mock.getCron('cron-b');
  await mock.getCron('cron-c');

  assert(mock.calls.getCron.length === 3, 'getCron called three times');
  assertEqual(mock.calls.getCron[0][0], 'cron-a', 'first call arg');
  assertEqual(mock.calls.getCron[1][0], 'cron-b', 'second call arg');
  assertEqual(mock.calls.getCron[2][0], 'cron-c', 'third call arg');
}

// ---------------------------------------------------------------------------
// Test 5: pauseCron / resumeCron toggle active flag
// ---------------------------------------------------------------------------

async function testPauseResume() {
  console.log('\nTest 5: pauseCron / resumeCron stubs');

  const mock = createMockClient();

  const paused = await mock.pauseCron('my-cron');
  assert(!paused.active, 'pauseCron stub returns active=false');

  const resumed = await mock.resumeCron('my-cron');
  assert(resumed.active, 'resumeCron stub returns active=true');
}

// ---------------------------------------------------------------------------
// Run all tests
// ---------------------------------------------------------------------------

async function main() {
  console.log('=== Jobs Done SDK — Mock Client Tests ===');

  await testDefaultStubs();
  await testCustomOverrides();
  await testVoidMethods();
  await testCallAccumulation();
  await testPauseResume();

  console.log('\nAll tests passed!');
}

main().catch((err) => {
  console.error('\nTest failed:', err.message);
  process.exit(1);
});
