<!-- Maintained by maister — edit the source documents, not this file. -->
# Documentation Index

A map of this project's documentation: one entry per file, saying what it is for and when to open it. Open the files themselves; an entry never holds their content.

## Project documentation

### System Architecture (`project/architecture.md`)
How the web app, API, shared contracts and MongoDB fit together and how a request flows through them. Open when a change crosses app boundaries or touches REST routes, the task schema, configuration or Compose.

### Development Roadmap (`project/roadmap.md`)
What has been delivered and what is deliberately deferred. Open when choosing the next piece of work or checking whether a feature is in scope yet.

### Technology Stack (`project/tech-stack.md`)
Which languages, frameworks, tools and versions the project uses, and why. Open when adding or upgrading a dependency, or when changing tests, CI or the order the shared package is built in.

### Project Vision (`project/vision.md`)
What Task Tracker is for, who uses it and what counts as success. Open when judging whether a feature fits the project's purpose.

## Standards: backend

### API Design (`standards/backend/api.md`)
How API responses are shaped and how server code handles URLs it is given. Read in full before: choosing response fields, serialising models, fetching URLs from requests, webhooks or stored data.

### Backend conventions (`standards/backend/conventions.md`)
How the NestJS API in `apps/api` is structured, stored, validated and tested. Read in full before: feature modules and routes, the auth guard and user scoping, Mongoose schemas and indexes, Nest dependency hoisting, request validation, Jest specs, health checks and logging.

## Standards: data

### Database Queries (`standards/data/queries.md`)
How data is read and written safely and fast. Read in full before: loading related records, N+1 risks, indexes for new queries, transactions and concurrent updates, connection and query timeouts.

### Schema and Migrations (`standards/data/schema.md`)
How the database schema and its migrations are changed. Read in full before: creating or editing migrations, rollbacks, zero-downtime schema changes, building indexes, constraints, column types, delete behaviour.

## Standards: frontend

### Frontend conventions (`standards/frontend/conventions.md`)
How the Next.js app in `apps/web` is structured and tested. Read in full before: routes and feature folders, UI primitives, server state and API calls, forms, styling, Vitest specs, accessible labels and copy.

## Standards: global

### Global conventions (`standards/global/conventions.md`)
Conventions that apply across the whole monorepo. Read in full before: naming files and packages, formatting and TypeScript settings, shared package dependencies, API error responses, environment variables and docs sync, identity and CORS.

### Minimal Implementation (`standards/global/minimal-implementation.md`)
How far a change reaches beyond what its task asks. Read in full before: scoping a change, touching neighbouring code, adding unrequested tests, docs or files.

## Standards: testing

### Test Writing (`standards/testing/test-writing.md`)
How tests are written and what they cover. Read in full before: writing or changing tests, mocking, choosing test cases, timing and randomness in tests, handling a failing test or check.
