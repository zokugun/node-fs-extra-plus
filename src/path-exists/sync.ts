import type { PathLike } from 'node:fs';

import { OK_FALSE, OK_TRUE, type Success } from '@zokugun/xtry';

import { access, lstat } from '../fs/sync.js';

export function pathExists(path: PathLike, options?: { preserveSymlinks?: boolean }): Success<boolean> {
	const fn = options?.preserveSymlinks ? lstat : access
	const result = fn(path);

	return result.fails ? OK_FALSE : OK_TRUE;
}
