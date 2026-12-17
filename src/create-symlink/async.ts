import type { Result } from '@zokugun/xtry';
import type fs from 'node:fs';
import type { CreateSymlinkOptions } from '../types/create-symlink.js';
import type { FsResult } from '../types/fs-result.js';

import { ok, OK } from '@zokugun/xtry';
import path from 'node:path';

import { mkdirs } from '../ensure-dir/async.js';
import { stat, lstat, exists, symlink, unlink } from '../fs/async.js';
import { areIdentical } from '../utils/are-identical.js';

export async function createSymlink(source: string, target: string, options?: CreateSymlinkOptions): Promise<Result<void, NodeJS.ErrnoException | Error>> {
	const relative = await symlinkPaths(source, target);
	if(relative.fails) {
		return relative;
	}

	const stats = await lstat(target);
	if(!stats.fails && stats.value.isSymbolicLink()) {
		const sourceStats = await stat(relative.value.toCwd);

		if(sourceStats.fails) {
			return sourceStats;
		}

		const overwrite = options?.overwrite ?? false;
		const targetStats = await stat(target);

		if(targetStats.fails) {
			if(targetStats.error.code !== 'ENOENT') {
				return targetStats;
			}
			else if(overwrite) {
				const result = await unlink(target);

				if(result.fails) {
					return result;
				}
			}
		}
		else if(areIdentical(sourceStats.value, targetStats.value)) {
			return OK;
		}
		else if(overwrite) {
			const result = await unlink(target);

			if(result.fails) {
				return result;
			}
		}
	}

	source = relative.value.toDst;

	const type = await symlinkType(relative.value.toCwd, options?.type);
	const dir = path.dirname(target);

	const xstResult = await exists(dir);
	if(xstResult.fails) {
		return xstResult;
	}

	if(xstResult.value) {
		return symlink(source, target, type);
	}

	const result = await mkdirs(dir);
	if(result.fails) {
		return result;
	}

	return symlink(source, target, type);
}

async function symlinkPaths(source: string, target: string): Promise<FsResult<{ toCwd: string; toDst: string }>> {
	if(path.isAbsolute(source)) {
		const result = await lstat(source);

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

	const xstResult = await exists(relativeToTarget);
	if(xstResult.fails) {
		return xstResult;
	}

	if(xstResult.value) {
		return ok({
			toCwd: relativeToTarget,
			toDst: source,
		});
	}

	const result = await lstat(source);

	if(result.fails) {
		result.error.message = result.error.message.replace('lstat', 'ensureSymlink');

		return result;
	}

	return ok({
		toCwd: source,
		toDst: path.relative(dir, source),
	});
}

async function symlinkType(file: string, type: fs.symlink.Type | null | undefined): Promise<fs.symlink.Type> {
	if(type) {
		return type;
	}

	const stats = await lstat(file);
	if(stats.fails) {
		return 'file';
	}

	return stats.value.isDirectory() ? 'dir' : 'file';
}

export const ensureSymlink = createSymlink;
