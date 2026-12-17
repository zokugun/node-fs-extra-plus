import type { PathLike } from 'node:fs';
import { access, lstat } from '../fs/sync.js';

export function isExisting(path: PathLike, options?: { preserveSymlinks?: boolean }): boolean {
	const fn = options?.preserveSymlinks ? lstat : access
	const result = fn(path);

	return !result.fails;
}
