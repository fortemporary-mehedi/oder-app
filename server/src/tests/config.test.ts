import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe('server configuration', () => {
  it('reports all missing required environment variables together', async () => {
    vi.stubEnv('MONGODB_URI', '');
    vi.stubEnv('FIREBASE_PROJECT_ID', '');

    await expect(import('../config')).rejects.toThrow(
      'Missing required environment variables: MONGODB_URI, FIREBASE_PROJECT_ID'
    );
  });
});
