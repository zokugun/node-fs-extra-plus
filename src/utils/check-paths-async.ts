import type { BigIntStats } from 'node:fs';
import type { FsResult } from '../types/fs-result.js';

import { err, ok } from '@zokugun/xtry/async';
import path from 'node:path';

import { areIdentical } from './are-identical.js';
import { FsError } from '../types/fs-error.js';
import { isNormalizedMatch } from './isNormalizedMatch.js';
import { isSourceSubdir } from './is-source-subdir.js';
import { stat, lstat } from '../fs/async.js';

export async function checkPathsAsync(source: string, srcStat: BigIntStats | null, destination: string, destStat: BigIntStats | null, funcName: 'copy' | 'move', options: { preserveSymlinks?: boolean }): Promise<FsResult<{ srcStat: BigIntStats; destStat: BigIntStats | null; isChangingCase?: boolean }>> {
	if(!srcStat) {
		const stats = await getStatsAsync(source, destination, options);
		if(stats.fails) {
			return stats;
		}

		({ srcStat, destStat } = stats.value);
	}

	if(destStat) {
		if(areIdentical(srcStat, destStat)) {
			const sourceBaseName = path.basename(source);
			const destinationBaseName = path.basename(destination);

			if(funcName === 'move' && sourceBaseName !== destinationBaseName && isNormalizedMatch(sourceBaseName, destinationBaseName)) {
				return ok({ srcStat, destStat, isChangingCase: true });
			}

			return err(new FsError('Source and destination must not be the same.'));
		}

		if(srcStat.isDirectory() && !destStat.isDirectory()) {
			return err(new FsError(`Cannot overwrite non-directory '${destination}' with directory '${source}'.`));
		}

		if(!srcStat.isDirectory() && destStat.isDirectory()) {
			return err(new FsError(`Cannot overwrite directory '${destination}' with non-directory '${source}'.`));
		}
	}

	if(srcStat.isDirectory() && isSourceSubdir(source, destination)) {
		return err(new FsError(`Cannot ${funcName} '${source}' to a subdirectory of itself, '${destination}'.`));
	}

	return ok({ srcStat, destStat });
}

export async function getStatsAsync(source: string, destination: string, options: { preserveSymlinks?: boolean }): Promise<FsResult<{ srcStat: BigIntStats; destStat: BigIntStats | null }>> {
	const statFn = options.preserveSymlinks ? lstat : stat;

	const sourceStats = await statFn(source, { bigint: true });
	if(sourceStats.fails) {
		return sourceStats;
	}

	const destinationStats = await statFn(destination, { bigint: true });
	if(destinationStats.fails) {
		if(destinationStats.error.code === 'ENOENT') {
			return ok({ srcStat: sourceStats.value, destStat: null });
		}
		else {
			return destinationStats;
		}
	}

	return ok({ srcStat: sourceStats.value, destStat: destinationStats.value });
}
