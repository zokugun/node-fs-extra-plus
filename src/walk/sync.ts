import type { BigIntStats, PathLike } from 'node:fs';
import type { Globber, WalkFilterSync, WalkItem, WalkOptionsSync } from '../types/walk.js';

import { isFunction } from '@zokugun/is-it-type';
import { err, ok, type Result } from '@zokugun/xtry';
import path from 'node:path';

import { lstat, stat, readdir } from '../fs/sync.js';
import { pico } from '../globber/index.js';
import { FsError } from '../types/fs-error.js';
import { toPathString } from '../utils/to-path-string.js';

function * emptyGenerator(): Generator<Result<string | WalkItem, NodeJS.ErrnoException>> {
	// no yield
}

export function walk(dir: PathLike, options: WalkOptionsSync & { asPaths: true; collect: true }): Result<string[], NodeJS.ErrnoException | FsError>;
export function walk(dir: PathLike, options: WalkOptionsSync & { collect: true }): Result<WalkItem[], NodeJS.ErrnoException | FsError>;
export function walk(dir: PathLike, options: WalkOptionsSync & { asPaths: true }): Result<Generator<Result<string, NodeJS.ErrnoException>>, NodeJS.ErrnoException | FsError>;
export function walk(dir: PathLike, options?: WalkOptionsSync): Result<Generator<Result<WalkItem, NodeJS.ErrnoException>>, NodeJS.ErrnoException | FsError>;
export function walk(dir: PathLike, options: WalkOptionsSync = {}): Result<Generator<Result<WalkItem | string, NodeJS.ErrnoException>> | string[] | WalkItem[], NodeJS.ErrnoException | FsError> {
	if(options.maxDepth === -1) {
		options.maxDepth = Number.POSITIVE_INFINITY;
	}

	if(options.maxResults === -1) {
		options.maxResults = Number.POSITIVE_INFINITY;
	}

	const {
		absolute = false,
		asPaths = false,
		emptyIfDirMissing = false,
		collect = false,
		filter,
		followSymlinks = true,
		glob,
		markDirectories = false,
		maxDepth = Number.POSITIVE_INFINITY,
		maxResults = Number.POSITIVE_INFINITY,
		onlyDirectories = false,
		onlyFiles = false,
		preserveSymlinks = false,
		signal,
		sorter,
		traverseAll = false,
	} = options;

	const rootPath = toPathString(dir);
	const basePath = path.resolve(rootPath);
	const statFn = preserveSymlinks ? lstat : stat;

	const rootStats = statFn(basePath, { bigint: true });

	if(rootStats.fails) {
		if(emptyIfDirMissing) {
			if(collect) {
				return ok([]);
			}
			else {
				return ok(emptyGenerator());
			}
		}

		return rootStats;
	}

	if(!rootStats.value.isDirectory()) {
		const error = new FsError('ENOTDIR: not a directory');
		error.code = 'ENOTDIR';
		error.path = basePath;

		return err(error);
	}

	let matcher: Globber | undefined;

	if(glob) {
		if(isFunction(glob)) {
			matcher = glob;
		}
		else {
			matcher = pico(glob);
		}
	}

	const rootItem = toItem(absolute ? basePath : '', rootStats.value);
	let index = 0;

	const isAllowed: WalkFilterSync
		= matcher
			? (filter ? ((item, index) => matcher(item.path) && filter(item, index)) : (({ path }) => matcher(path)))
			: (filter ?? (() => true));

	const shouldInclude: (stats: BigIntStats) => boolean
		= onlyDirectories
			? (onlyFiles ? (() => false) : ((stats) => stats.isDirectory()))
			: (onlyFiles ? ((stats) => stats.isFile()) : (() => true));

	function toItem(currentPath: string, stats: BigIntStats): WalkItem {
		const yieldPath = absolute ? currentPath : path.relative(basePath, currentPath);

		return {
			path: stats.isDirectory() && markDirectories && !yieldPath.endsWith(path.sep) ? `${yieldPath}${path.sep}` : yieldPath,
			stats,
		};
	}

	function * walkPath(currentPath: string, currentItem: WalkItem, depth: number, includeSelf: boolean): Generator<Result<string | WalkItem, NodeJS.ErrnoException>> {
		if(includeSelf && shouldInclude(currentItem.stats)) {
			index += 1;

			if(asPaths) {
				yield ok(currentItem.path);
			}
			else {
				yield ok(currentItem);
			}
		}

		if(!currentItem.stats.isDirectory() || depth > maxDepth || index >= maxResults || (signal?.aborted)) {
			return;
		}

		if(!followSymlinks && currentItem.stats.isSymbolicLink()) {
			return;
		}

		const readResult = readdir(currentPath);
		if(readResult.fails) {
			yield readResult;

			return;
		}

		const entries = sorter ? readResult.value.sort(sorter) : readResult.value;

		for(const entry of entries) {
			const entryPath = path.join(currentPath, entry);
			const entryStats = statFn(entryPath, { bigint: true });

			if(entryStats.fails) {
				yield entryStats;

				continue;
			}

			const item = toItem(entryPath, entryStats.value);
			const allowed = isAllowed(item, index);

			if(allowed) {
				yield * walkPath(entryPath, item, depth + 1, true);
			}
			else if(traverseAll && entryStats.value.isDirectory()) {
				yield * walkPath(entryPath, item, depth + 1, false);
			}

			if(index >= maxResults || (signal?.aborted)) {
				return;
			}
		}
	}

	const generator = walkPath(basePath, rootItem, 0, false);

	if(collect) {
		const items: Array<string | WalkItem> = [];

		for(const result of generator) {
			if(result.fails) {
				return err(result.error);
			}

			items.push(result.value);
		}

		return ok(items as any);
	}

	return ok(generator);
}
