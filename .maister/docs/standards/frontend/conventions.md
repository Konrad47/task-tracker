# Frontend conventions

## Framework

- **Established**: Next.js App Router with `src/app` for routes only.
- **Established**: feature modules under `src/features/tasks/`.
- **Established**: UI primitives under `src/components/ui/` (shadcn-style: Button, Input, Select, Card, Badge, Label).

## State and data

- **Established**: TanStack Query for server state (`src/components/providers.tsx` is a client component).
- **Established**: Nest API is the only persistence boundary (`src/lib/api-client.ts` for HTTP; `src/features/tasks/api.ts` for task CRUD).
- **Established**: forms use React Hook Form + Zod schemas from `@task-tracker/shared`.

## Styling

- **Established**: Tailwind CSS v4 plus local UI primitives.

## Testing

- **Established**: Vitest unit tests colocated as `*.spec.ts` / `*.spec.tsx` under `apps/web/src`. Run with `pnpm --filter @task-tracker/web test`.
- **Required**: assert observable behavior (fetch URLs/methods, form and filter outcomes, loading/empty/error copy). Query by accessible name. Mock `fetch` / `@/features/tasks/api`. Fresh QueryClient per test (`retry: false`). Do not assert CSS classes or shadcn internals.
- **Established**: ESLint uses Next core-web-vitals plus Prettier; specs also use Testing Library, jest-dom, and Vitest plugins.
- **Out of scope**: Playwright/e2e; page/layout/providers wiring; UI primitives.

## Observability

- **Established**: Sentry is initialized in `src/instrumentation-client.ts` (browser), `src/sentry.server.config.ts` and `src/sentry.edge.config.ts` (loaded by `src/instrumentation.ts`); `src/app/global-error.tsx` reports render errors. Trace sampling is 1.0 in development and 0.1 in production; Replay records a tenth of sessions and every session with an error.

## Accessibility

- **Recommended**: labeled form fields, filter buttons, loading/empty/error copy.
