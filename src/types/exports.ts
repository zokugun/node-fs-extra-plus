import type { PlatformPath } from '@zokugun/fs-path';
import type { CopyFilterAsync, CopyFilterSync, CopyOptionsAsync, CopyOptionsSync } from './copy.js';
import type { FsResult } from './fs-result.js';
import type { FsVoidResult } from './fs-void-result.js';
import type { ReadStreamOptions, WriteStreamOptions } from './stream.js';
import type { StringifyJsonOptions } from './stringify-json.js';
import type { Globber, WalkFilterAsync, WalkFilterSync, WalkItem, WalkOptionsAsync, WalkOptionsSync, WalkSorter } from './walk.js';

export const typeExports = {
	CopyFilterAsync: undefined as unknown as CopyFilterAsync,
	CopyFilterSync: undefined as unknown as CopyFilterSync,
	CopyOptionsAsync: undefined as unknown as CopyOptionsAsync,
	CopyOptionsSync: undefined as unknown as CopyOptionsSync,
	FsResult: undefined as unknown as FsResult<unknown>,
	FsVoidResult: undefined as unknown as FsVoidResult,
	Globber: undefined as unknown as Globber,
	PlatformPath: undefined as unknown as PlatformPath,
	ReadStreamOptions: undefined as unknown as ReadStreamOptions,
	StringifyJsonOptions: undefined as unknown as StringifyJsonOptions,
	WriteStreamOptions: undefined as unknown as WriteStreamOptions,
	WalkFilterAsync: undefined as unknown as WalkFilterAsync,
	WalkFilterSync: undefined as unknown as WalkFilterSync,
	WalkItem: undefined as unknown as WalkItem,
	WalkOptionsAsync: undefined as unknown as WalkOptionsAsync,
	WalkOptionsSync: undefined as unknown as WalkOptionsSync,
	WalkSorter: undefined as unknown as WalkSorter,
};

/* eslint-disable unicorn/prefer-export-from */
export {
	type CopyFilterAsync,
	type CopyFilterSync,
	type CopyOptionsAsync,
	type CopyOptionsSync,
	type FsResult,
	type FsVoidResult,
	type Globber,
	type ReadStreamOptions,
	type StringifyJsonOptions,
	type WriteStreamOptions,
	type WalkFilterAsync,
	type WalkFilterSync,
	type WalkItem,
	type WalkOptionsAsync,
	type WalkOptionsSync,
	type WalkSorter,
};
/* eslint-enable unicorn/prefer-export-from */
