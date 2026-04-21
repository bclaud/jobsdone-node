# SDK — Node.js / TypeScript

Official Node.js SDK for Jobs Done API. Provides type-safe access to all API endpoints.

- **Public repo**: [github.com/bclaud/jobsdone-node](https://github.com/bclaud/jobsdone-node)
- **npm package**: `jobsdone-sdk`
- **License**: MIT

## Repository Structure

This SDK is a **standalone open-source repository** that is linked into the Jobs Done monorepo as a **git submodule** at `sdk/nodejs/`.

| Context | Location |
|---------|----------|
| Standalone repo | `https://github.com/bclaud/jobsdone-node` |
| Monorepo submodule | `sdk/nodejs/` in [jobs_done](https://github.com/bclaud/jobs_done) |

Development can happen in either context — standalone or within the monorepo.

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

### Standalone (outside monorepo)

```bash
git clone https://github.com/bclaud/jobsdone-node
cd jobsdone-node
npm install
npm run build
```

### Within the monorepo

```bash
just sdk-deps         # npm install
just sdk-build        # tsc
just sdk-generate     # Regenerate types from OpenAPI spec
```

### Committing changes (submodule workflow)

When developing inside the monorepo's `sdk/nodejs/` directory, remember this is a git submodule pointing to a separate repo. The workflow is:

1. **Commit and push in the submodule first:**
   ```bash
   cd sdk/nodejs
   git add -A && git commit -m "feat: your change"
   git push origin main
   ```
2. **Then update the submodule reference in the monorepo:**
   ```bash
   cd ../..   # back to monorepo root
   git add sdk/nodejs
   git commit -m "chore: update nodejs sdk submodule"
   ```

If you only commit in the monorepo without pushing the submodule, other clones will fail to resolve the submodule reference.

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
