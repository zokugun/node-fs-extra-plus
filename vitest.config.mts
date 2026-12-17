import { defineConfig } from 'vitest/config';

export default defineConfig({
	oxc: {
		target: 'es2022',
	},
	test: {
		environment: 'node',
		include: ['./test/**/*.test.ts'],
		reporters: 'dot',
		setupFiles: ['./test/vitest.setup.ts'],
		typecheck: {
			enabled: true,
			include: ['./test/types/**/*.test.ts'],
			tsconfig: './test/tsconfig.json',
			ignoreSourceErrors: true,
		},
		coverage: {
			reporter: ['html'],
			reportsDirectory: './coverage'
		}
	},
});
