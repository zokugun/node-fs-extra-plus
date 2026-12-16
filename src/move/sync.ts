import type { FsVoidResult } from '../types/fs-void-result.js';
import type { MoveOptions } from '../types/move.js';

import { err, OK } from '@zokugun/xtry/sync';
import path from 'node:path';

import { copy } from '../copy/sync.js';
import { mkdirs } from '../ensure-dir/sync.js';
import { lstat, rename } from '../fs/sync.js';
import { remove } from '../remove/sync.js';
import { FsError } from '../types/fs-error.js';
import { checkParentPathsSync } from '../utils/check-parent-paths-sync.js';
import { checkPathsSync } from '../utils/check-paths-sync.js';

export function move(source: string, destination: string, options: MoveOptions = {}): FsVoidResult {
	options.preserveSymlinks ??= true;

	const overwrite = options.overwrite ?? false;

	const checkPathsResult = checkPathsSync(source, null, destination, null, 'move', options);
	if(checkPathsResult.fails) {
		return checkPathsResult;
	}

	const { srcStat, isChangingCase = false } = checkPathsResult.value;

	const checkParentResult = checkParentPathsSync(source, srcStat, destination, 'move');
	if(checkParentResult.fails) {
		return checkParentResult;
	}

	// If the parent of dest is not root, make sure it exists before proceeding
	const destinationParent = path.dirname(destination);
	const parsedParentPath = path.parse(destinationParent);
	if(parsedParentPath.root !== destinationParent) {
		const mdResult = mkdirs(destinationParent);
		if(mdResult.fails) {
			return mdResult;
		}
	}

	if(!isChangingCase) {
		if(overwrite) {
			const result = remove(destination);
			if(result.fails) {
				return result;
			}
		}
		else {
			const stats = lstat(destination);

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
	const rnResult = rename(source, destination);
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

		const cpResult = copy(source, destination, options);
		if(cpResult.fails) {
			return cpResult;
		}

		return remove(source);
	}

	return OK;
}
