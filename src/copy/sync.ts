import type { BigIntStats } from 'node:fs';
import type { FsVoidResult } from '../types/fs-void-result.js';

import { isFunction } from '@zokugun/is-it-type';
import { err, OK, xdefer } from '@zokugun/xtry/sync';
import path from 'node:path';
import process from 'node:process';

import { mkdirs } from '../ensure-dir/sync.js';
import * as fs from '../fs/sync.js';
import { pico } from '../globber/index.js';
import { isExisting } from '../is-existing/sync.js';
import { openDir } from '../open-dir/sync.js';
import { FsError } from '../types/fs-error.js';
import { checkParentPathsSync } from '../utils/check-parent-paths-sync.js';
import { checkPathsSync, getStatsSync } from '../utils/check-paths-sync.js';
import { isSourceSubdir } from '../utils/is-source-subdir.js';
import { utimesMillisSync } from '../utils/utimes-sync.js';
import { CopyFilterSync, CopyOptionsSync } from '../types/copy.js';

type Options = Required<Pick<CopyOptionsSync, 'errorOnExist' | 'overwrite' | 'preserveSymlinks' | 'preserveTimestamps'>>;

export function copy(source: string, destination: string, options: CopyOptionsSync = {}): FsVoidResult { // {{{
	const {
		errorOnExist = false,
		filter,
		glob,
		overwrite = true,
		preserveSymlinks = true,
		preserveTimestamps = false,
	} = options;

	const normalizedOptions = {
		errorOnExist,
		overwrite,
		preserveSymlinks,
		preserveTimestamps,
	};

	const stats = checkPathsSync(source, null, destination, null, 'copy', normalizedOptions);
	if(stats.fails) {
		return stats;
	}

	const { srcStat, destStat } = stats.value;

	const check = checkParentPathsSync(source, srcStat, destination, 'copy');
	if(check.fails) {
		return check;
	}

	let matcher: ((path: string) => boolean) | undefined;

	if(glob) {
		if(isFunction(glob)) {
			matcher = glob;
		}
		else {
			matcher = pico(glob);
		}
	}

	const isAllowed: CopyFilterSync
		= matcher
			? (filter ? (source, destination) => matcher(source.path) && filter(source, destination) : (({ path }) => matcher(path)))
			: (filter ? ((source, destination) => filter(source, destination)) : (() => true));

	if(!isAllowed({ path: source, stats: srcStat }, { path: destination, stats: destStat })) {
		return OK;
	}

	const destinationParent = path.dirname(destination);

	if(!isExisting(destinationParent)) {
		const result = mkdirs(destinationParent);
		if(result.fails) {
			return result;
		}
	}

	return getStatsAndPerformCopy(destStat, source, destination, isAllowed, normalizedOptions);
} // }}}

function getStatsAndPerformCopy(destinationStat: BigIntStats | null, source: string, destination: string, isAllowed: CopyFilterSync, options: Options): FsVoidResult { // {{{
	const statFn = options.preserveSymlinks ? fs.lstat : fs.stat;

	const sourceStats = statFn(source, { bigint: true });
	if(sourceStats.fails) {
		return sourceStats;
	}

	if(sourceStats.value.isDirectory()) {
		return onDir(sourceStats.value, destinationStat, source, destination, isAllowed, options);
	}
	else if(sourceStats.value.isFile() || sourceStats.value.isCharacterDevice() || sourceStats.value.isBlockDevice()) {
		return onFile(sourceStats.value, destinationStat, source, destination, options);
	}
	else if(sourceStats.value.isSymbolicLink()) {
		return onLink(destinationStat, source, destination, options);
	}
	else if(sourceStats.value.isSocket()) {
		return err(new FsError(`Cannot copy a socket file: ${source}`));
	}
	else if(sourceStats.value.isFIFO()) {
		return err(new FsError(`Cannot copy a FIFO pipe: ${source}`));
	}

	return err(new FsError(`Unknown file: ${source}`));
} // }}}

function onDir(sourceStat: BigIntStats, destinationStat: BigIntStats | null, source: string, destination: string, isAllowed: CopyFilterSync, options: Options): FsVoidResult { // {{{
	if(destinationStat) {
		return copyDir(source, destination, isAllowed, options);
	}

	const mkdResult = mkdirs(destination);
	if(mkdResult.fails) {
		return mkdResult;
	}

	const cpResult = copyDir(source, destination, isAllowed, options);
	if(cpResult.fails) {
		return cpResult;
	}

	const sdmResult = fs.chmod(destination, Number(sourceStat.mode));
	if(sdmResult.fails) {
		return sdmResult;
	}

	return OK;
} // }}}

function copyDir(source: string, destination: string, isAllowed: CopyFilterSync, options: Options): FsVoidResult { // {{{
	const dirResult = openDir(source);
	if(dirResult.fails) {
		return dirResult;
	}

	const dir = dirResult.value;
	const close = xdefer(dir.closeSync, dir);

	// eslint-disable-next-line no-constant-condition
	while(true) {
		const dirent = dir.readSync();
		if(dirent.fails) {
			return close(dirent);
		}

		if(dirent.value === null) {
			break;
		}

		const { name } = dirent.value;
		const sourceItem = path.join(source, name);
		const destinationItem = path.join(destination, name);

		const stats = getStatsSync(sourceItem, destinationItem, options);
		if(stats.fails) {
			return stats;
		}

		const { srcStat, destStat } = stats.value;

		if(!isAllowed({ path: sourceItem, stats: srcStat }, { path: destinationItem, stats: destStat })) {
			continue;
		}
		const checkResult = checkPathsSync(sourceItem, srcStat, destinationItem, destStat, 'copy', options);
		if(checkResult.fails) {
			return close(checkResult);
		}

		const result = getStatsAndPerformCopy(checkResult.value.destStat, sourceItem, destinationItem, isAllowed, options);
		if(result.fails) {
			return close(result);
		}
	}

	return close(OK);
} // }}}

function onFile(sourceStat: BigIntStats, destinationStat: BigIntStats | null, source: string, destination: string, options: Options): FsVoidResult { // {{{
	if(!destinationStat) {
		return copyFile(sourceStat, source, destination, options);
	}

	if(options.overwrite) {
		const result = fs.unlink(destination);
		if(result.fails) {
			return result;
		}

		return copyFile(sourceStat, source, destination, options);
	}

	if(options.errorOnExist) {
		return err(new FsError(`'${destination}' already exists`));
	}

	return OK;
} // }}}

function copyFile(sourceStat: BigIntStats, source: string, destination: string, options: Options): FsVoidResult { // {{{
	const cpResult = fs.copyFile(source, destination);
	if(cpResult.fails) {
		return cpResult;
	}

	if(options.preserveTimestamps) {
		// Make sure the file is writable before setting the timestamp
		// otherwise open fails with EPERM when invoked with 'r+'
		// (through utimes call)
		if(fileIsNotWritable(Number(sourceStat.mode))) {
			const result = makeFileWritable(destination, Number(sourceStat.mode));
			if(result.fails) {
				return result;
			}
		}

		// Set timestamps and mode correspondingly

		// Note that The initial srcStat.atime cannot be trusted
		// because it is modified by the read(2) system call
		// (See https://nodejs.org/api/fs.html#fs_stat_time_values)
		const statResult = fs.stat(source);
		if(statResult.fails) {
			return statResult;
		}

		const { atime, mtime } = statResult.value;

		const utResult = utimesMillisSync(destination, atime, mtime);
		if(utResult.fails) {
			return utResult;
		}
	}

	return fs.chmod(destination, Number(sourceStat.mode));
} // }}}

function fileIsNotWritable(sourceMode: number): boolean { // {{{
	return (sourceMode & 0o200) === 0;
} // }}}

function makeFileWritable(destination: string, sourceMode: number): FsVoidResult { // {{{
	return fs.chmod(destination, sourceMode | 0o200);
} // }}}

function onLink(destinationStat: BigIntStats | null, source: string, destination: string, options: Options): FsVoidResult { // {{{
	let resolveResult = fs.readlink(source);
	if(resolveResult.fails) {
		return resolveResult;
	}

	const resolvedSource = options.preserveSymlinks ? resolveResult.value : path.resolve(process.cwd(), resolveResult.value);

	if(!destinationStat) {
		return fs.symlink(resolvedSource, destination);
	}

	let resolvedDestination: string;

	resolveResult = fs.readlink(destination);
	if(resolveResult.fails) {
		if(resolveResult.error.code === 'EINVAL' || resolveResult.error.code === 'UNKNOWN') {
			return fs.symlink(resolvedSource, destination);
		}

		return resolveResult;
	}
	else {
		resolvedDestination = resolveResult.value;
	}

	if(!options.preserveSymlinks) {
		resolvedDestination = path.resolve(process.cwd(), resolvedDestination);
	}

	// If both symlinks resolve to the same target, they are still distinct symlinks
	// that can be copied/overwritten. Only check subdirectory constraints when
	// the resolved paths are different.
	if(resolvedSource !== resolvedDestination) {
		if(isSourceSubdir(resolvedSource, resolvedDestination)) {
			return err(new FsError(`Cannot copy '${resolvedSource}' to a subdirectory of itself, '${resolvedDestination}'.`));
		}

		// do not copy if src is a subdir of dest since unlinking
		// dest in this case would result in removing src contents
		// and therefore a broken symlink would be created.
		if(isSourceSubdir(resolvedDestination, resolvedSource)) {
			return err(new FsError(`Cannot overwrite '${resolvedDestination}' with '${resolvedSource}'.`));
		}
	}

	// copy the link
	const ulResult = fs.unlink(destination);
	if(ulResult.fails) {
		return ulResult;
	}

	return fs.symlink(resolvedSource, destination);
} // }}}
