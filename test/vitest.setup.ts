import type { BigIntStats } from 'node:fs';

import { expect } from 'vitest';

interface CustomMatchers<R = unknown> {
	toBeCloseToBigIntStats(expected: BigIntStats, precisionMs: number): R;
}

declare module 'vitest' {
	interface Assertion<T = any> extends CustomMatchers<T> { }
	interface AsymmetricMatchersContaining extends CustomMatchers { }
}

expect.extend({
	toBeCloseToBigIntStats(received: BigIntStats, expected: BigIntStats, precisionMs: number) {
		const { utils } = this;
		const precisionNs = BigInt(precisionMs) * 1_000_000n;
		const timeFields = ['atimeNs', 'mtimeNs', 'ctimeNs', 'birthtimeNs'] as const;
		const errors: string[] = [];

		for(const field of timeFields) {
			const diff = received[field] > expected[field] ? received[field] - expected[field] : expected[field] - received[field];

			if(diff > precisionNs) {
				errors.push(`${field}: expected ${expected[field]}n, got ${received[field]}n (diff ${diff}n > ${precisionNs}n)`);
			}
		}

		const otherFields = ['size', 'mode', 'uid', 'gid', 'dev', 'ino'] as const;

		for(const field of otherFields) {
			if(received[field] !== expected[field]) {
				errors.push(`${field}: expected ${expected[field]}, got ${received[field]}`);
			}
		}

		const pass = errors.length === 0;

		return {
			pass,
			message: () => pass
				? `Expected stats not to match within ${precisionMs}ms precision`
				: `BigIntStats mismatch:\n${errors.join('\n')}\n\n` +
					`Expected: ${utils.printExpected(expected)}\n` +
					`Received: ${utils.printReceived(received)}`,
		};
	},
});
