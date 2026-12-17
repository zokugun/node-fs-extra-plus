import type { PathLike } from 'node:fs';

import { access, lstat } from '../fs/async.js';

export async function isExisting(path: PathLike, options?: { preserveSymlinks?: boolean }): Promise<boolean> {
	const fn = options?.preserveSymlinks ? lstat : access
	const result = await fn(path);

	return !result.fails;
}
