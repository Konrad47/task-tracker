import * as Sentry from '@sentry/nestjs';
import { existsSync } from 'node:fs';

for (const file of ['../../.env', '.env']) {
  if (existsSync(file)) {
    process.loadEnvFile(file);
  }
}

const isProduction = process.env.NODE_ENV === 'production';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.SENTRY_ENVIRONMENT ?? (isProduction ? 'production' : 'development'),
  tracesSampleRate: isProduction ? 0.1 : 1.0,
  integrations: [Sentry.pinoIntegration()],
});
