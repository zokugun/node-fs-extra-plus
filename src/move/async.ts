import type { FsVoidResult } from '../types/fs-void-result.js';
import type { MoveOptions } from '../types/move.js';

import { err, OK } from '@zokugun/xtry/async';
import path from 'node:path';

import { copy } from '../copy/async.js';
import { mkdirs } from '../ensure-dir/async.js';
import { lstat, rename } from '../fs/async.js';
import { remove } from '../remove/async.js';
import { FsError } from '../types/fs-error.js';
import { checkParentPathsAsync } from '../utils/check-parent-paths-async.js';
import { checkPathsAsync } from '../utils/check-paths-async.js';

export async function move(source: string, destination: string, options: MoveOptions = {}): Promise<FsVoidResult> {
	options.preserveSymlinks ??= true;

	const overwrite = options.overwrite ?? false;

	const checkPathsResult = await checkPathsAsync(source, null, destination, null, 'move', options);
	if(checkPathsResult.fails) {
		return checkPathsResult;
	}

	const { srcStat, isChangingCase = false } = checkPathsResult.value;

	const checkParentResult = await checkParentPathsAsync(source, srcStat, destination, 'move');
	if(checkParentResult.fails) {
		return checkParentResult;
	}

	// If the parent of dest is not root, make sure it exists before proceeding
	const destinationParent = path.dirname(destination);
	const parsedParentPath = path.parse(destinationParent);
	if(parsedParentPath.root !== destinationParent) {
		const mdResult = await mkdirs(destinationParent);
		if(mdResult.fails) {
			return mdResult;
		}
	}

	if(!isChangingCase) {
		if(overwrite) {
			const result = await remove(destination);
			if(result.fails) {
				return result;
			}
		}
		else {
			const stats = await lstat(destination);

			if(stats.fails) {
				if(stats.error.code !== 'ENOENT') {
					return stats;
				}
			}
			else {
				return err(new FsError('destination already exists.'));
			}
		}
	}

	// Try w/ rename first, and try copy + remove if EXDEV
	const rnResult = await rename(source, destination);
	if(rnResult.fails) {
		if(rnResult.error.code !== 'EXDEV') {
			return rnResult;
		}

		// move across devices
		const options = {
			overwrite,
			errorOnExist: true,
			preserveTimestamps: true,
		};

		const cpResult = await copy(source, destination, options);
		if(cpResult.fails) {
			return cpResult;
		}

		return remove(source);
	}

	return OK;
}
