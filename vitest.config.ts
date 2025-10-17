import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: './jest.setup.ts',
    globals: true,
    coverage: {
      provider: 'v8', // Specify the coverage provider
      reporter: ['text', 'html'],
      all: true,
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.test.{ts,tsx}',
        'src/**/__tests__/**',
        'src/**/test-utils.{ts,tsx}',
        'src/**/mocks/**',
        'src/vite-env.d.ts'
      ],
      reportsDirectory: './coverage'
    },
  },
});
