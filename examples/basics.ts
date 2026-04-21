/**
 * Jobs Done SDK - Usage Examples
 * 
 * This script demonstrates the main features of the Jobs Done SDK.
 * 
 * Prerequisites:
 *   1. Start the server: just serve
 *   2. Create a user and get your API key:
 *      curl -X POST http://localhost:4000/api/users \
 *        -H "Content-Type: application/json" \
 *        -d '{"name": "Test User"}'
 *   3. Set your API key: export JOBSDONE_API_KEY=your-api-key
 *   4. Run: npx tsx examples/basics.ts
 */

import { createClient } from '../src/index.js';

const apiKey = process.env.JOBSDONE_API_KEY;
if (!apiKey) {
  console.error('Please set JOBSDONE_API_KEY environment variable');
  process.exit(1);
}

const client = createClient({
  apiKey,
  baseUrl: 'http://localhost:4000',
});

async function basics() {
  console.log('=== Jobs Done SDK - Basics ===\n');

  // Get current user
  console.log('1. Get current user:');
  const me = await client.getMe();
  console.log(`   User: ${me.name} (ID: ${me.id})`);
  console.log(`   API Key: ${me.apiKey.slice(0, 8)}...`);
  console.log('');

  // Create a cron job
  console.log('2. Create a cron job:');
  const cron = await client.createCron({
    logicId: 'daily-report-example',
    name: 'Daily Report',
    cronExpression: '0 9 * * 1-5', // 9 AM on weekdays
    webhookUrl: 'https://example.com/webhooks/report',
    body: { type: 'daily_digest' },
    maxAttempts: 3,
  });
  console.log(`   Created: ${cron.name} (${cron.logicId})`);
  console.log(`   Active: ${cron.active}`);
  console.log('');

  // List all cron jobs
  console.log('3. List cron jobs:');
  const crons = await client.listCrons();
  console.log(`   Found ${crons.length} cron job(s)`);
  for (const c of crons) {
    console.log(`   - ${c.name}: ${c.cronExpression}`);
  }
  console.log('');

  // Update a cron job
  console.log('4. Update a cron job:');
  const updated = await client.updateCron('daily-report-example', {
    maxAttempts: 5,
  });
  console.log(`   Updated maxAttempts to: ${updated.maxAttempts}`);
  console.log('');

  // Pause and resume
  console.log('5. Pause and resume cron job:');
  await client.pauseCron('daily-report-example');
  const paused = await client.getCron('daily-report-example');
  console.log(`   Paused: ${!paused.active}`);
  
  await client.resumeCron('daily-report-example');
  const resumed = await client.getCron('daily-report-example');
  console.log(`   Resumed: ${resumed.active}`);
  console.log('');

  // Enqueue a one-off job
  console.log('6. Enqueue a one-off job:');
  const job = await client.enqueue({
    logicId: 'send-welcome-email-example',
    description: { userId: 123, template: 'welcome' },
  });
  console.log(`   Enqueued: ${job.logicId} (state: ${job.state})`);
  console.log('');

  // List jobs
  console.log('7. List recent jobs:');
  const jobs = await client.listJobs();
  console.log(`   Found ${jobs.length} job(s)`);
  for (const j of jobs.slice(0, 3)) {
    console.log(`   - ${j.logicId}: ${j.state}`);
  }
  console.log('');

  // Get job stats
  console.log('8. Get user stats:');
  const stats = await client.getStats();
  console.log(`   Total crons: ${stats.overall.totalCrons}`);
  console.log(`   Total jobs: ${stats.overall.totalJobs}`);
  console.log(`   Completed jobs: ${stats.overall.completedJobs}`);
  console.log('');

  // Delete cron job
  console.log('9. Delete cron job:');
  await client.deleteCron('daily-report-example');
  console.log('   Deleted successfully');
  console.log('');

  console.log('Done!');
}

basics().catch(console.error);
