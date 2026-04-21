# SDK — Node.js / TypeScript

Official Node.js SDK for Jobs Done API. Provides type-safe access to all API endpoints.

## Quick Start

```typescript
import { createClient } from 'jobsdone-sdk';

const client = createClient({
  apiKey: process.env.JOBSDONE_API_KEY!,
  baseUrl: 'https://jobsdone.claudlabs.com', // optional, defaults to https://jobsdone.claudlabs.com
});

// Create a cron job
const cron = await client.createCron({
  logicId: 'daily-report-001',
  name: 'Daily Report',
  cronExpression: '0 9 * * *',
  webhookUrl: 'https://example.com/hooks/report',
});

// Enqueue a one-off job
await client.enqueue({
  logicId: 'send-email-user-123',
  description: 'Welcome email for new user',
});
```

## API Reference

### Users

```typescript
client.createUser(name)        // POST /api/users
client.getMe()                 // GET /api/users/me
client.getStats()              // GET /api/users/me/stats
```

### Cron Jobs

```typescript
client.listCrons()             // GET /api/crons
client.createCron(data)        // POST /api/crons
client.getCron(logicId)        // GET /api/crons/:id
client.updateCron(logicId, data) // PATCH /api/crons/:id
client.deleteCron(logicId)     // DELETE /api/crons/:id
client.pauseCron(logicId)      // PATCH /api/crons/:id/pause
client.resumeCron(logicId)     // PATCH /api/crons/:id/resume
```

### Jobs

```typescript
client.listJobs()              // GET /api/jobs
client.getJob(logicId)        // GET /api/jobs/:id
client.enqueue(data)           // POST /api/enqueue
client.cancelJob(logicId)      // DELETE /api/jobs/:id
```

## Development

```bash
just sdk-deps         # npm install
just sdk-build        # tsc
just sdk-generate     # Regenerate types from OpenAPI spec
```

## Architecture

The SDK uses native `fetch` (available in Node.js 18+) and is organized as:

```
src/
├── client.ts         # Main JobsDoneClient class
└── generated/        # Auto-generated from OpenAPI spec
    ├── models/       # TypeScript interfaces for all schemas
    ├── apis/         # API endpoint classes (optional low-level access)
    └── index.ts      # Public exports
```
