import type { NextConfig } from 'next';
import { withSentryConfig } from '@sentry/nextjs/config';
import path from 'node:path';

const nextConfig: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: path.join(__dirname, '../..'),
  transpilePackages: ['@task-tracker/shared'],
};

export default withSentryConfig(nextConfig, {
  org: 'own-rxm',
  project: 'task-tracker-frontend',
  authToken: process.env.SENTRY_AUTH_TOKEN,
  widenClientFileUpload: true,
  silent: !process.env.CI,
});
