import type { Result } from '@zokugun/xtry';
import type fs from 'node:fs';
import type { CreateSymlinkOptions } from '../types/create-symlink.js';
import type { FsResult } from '../types/fs-result.js';

import { ok, OK } from '@zokugun/xtry';
import path from 'node:path';

import { mkdirs } from '../ensure-dir/sync.js';
import { stat, lstat, exists, unlink, symlink } from '../fs/sync.js';
import { areIdentical } from '../utils/are-identical.js';

export function createSymlink(source: string, target: string, options?: CreateSymlinkOptions): Result<void, NodeJS.ErrnoException | Error> {
	const relative = symlinkPaths(source, target);
	if(relative.fails) {
		return relative;
	}

	const stats = lstat(target);

	if(!stats.fails && stats.value.isSymbolicLink()) {
		const sourceStats = stat(relative.value.toCwd);

		if(sourceStats.fails) {
			return sourceStats;
		}

		const overwrite = options?.overwrite ?? false;
		const targetStats = stat(target);

		if(targetStats.fails) {
			if(targetStats.error.code !== 'ENOENT') {
				return targetStats;
			}
			else if(overwrite) {
				const result = unlink(target);

				if(result.fails) {
					return result;
				}
			}
		}
		else if(areIdentical(sourceStats.value, targetStats.value)) {
			return OK;
		}
		else if(overwrite) {
			const result = unlink(target);

			if(result.fails) {
				return result;
			}
		}
	}

	source = relative.value.toDst;

	const type = symlinkType(relative.value.toCwd, options?.type);
	const dir = path.dirname(target);

	const existsResult = exists(dir);
	if(existsResult.fails) {
		return existsResult;
	}

	if(existsResult.value) {
		return symlink(source, target, type);
	}

	const result = mkdirs(dir);
	if(result.fails) {
		return result;
	}

	return symlink(source, target, type);
}

export function symlinkPaths(source: string, target: string): FsResult<{ toCwd: string; toDst: string }> {
	if(path.isAbsolute(source)) {
		const result = lstat(source);

		if(result.fails) {
			result.error.message = result.error.message.replace('lstat', 'ensureSymlink');

			return result;
		}

		return ok({
			toCwd: source,
			toDst: source,
		});
	}

	const dir = path.dirname(target);
	const relativeToTarget = path.join(dir, source);

	const xstResult = exists(relativeToTarget);
	if(xstResult.fails) {
		return xstResult;
	}

	if(xstResult.value) {
		return ok({
			toCwd: relativeToTarget,
			toDst: source,
		});
	}

	const result = lstat(source);

	if(result.fails) {
		result.error.message = result.error.message.replace('lstat', 'ensureSymlink');

		return result;
	}

	return ok({
		toCwd: source,
		toDst: path.relative(dir, source),
	});
}

function symlinkType(file: string, type: fs.symlink.Type | null | undefined): fs.symlink.Type {
	if(type) {
		return type;
	}

	const stats = lstat(file);
	if(stats.fails) {
		return 'file';
	}

	return stats.value.isDirectory() ? 'dir' : 'file';
}

export const ensureSymlink = createSymlink;
