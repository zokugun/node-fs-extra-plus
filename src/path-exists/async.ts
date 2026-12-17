import { type PathLike } from 'node:fs';
import { OK_FALSE, OK_TRUE, type Success } from '@zokugun/xtry';
import { access, lstat } from '../fs/async.js';

export async function pathExists(path: PathLike, options?: { preserveSymlinks?: boolean }): Promise<Success<boolean>> {
	const fn = options?.preserveSymlinks ? lstat : access
	const result = await fn(path);

	return result.fails ? OK_FALSE : OK_TRUE;
}
