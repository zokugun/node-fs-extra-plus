import type { BigIntStats } from 'node:fs';
import type { Globber } from './walk.js';
import { MaybePromise } from './types.js';

export type CopyFilter<T extends boolean | Promise<boolean>> = (source: CopyItem<BigIntStats>, destination: CopyItem<BigIntStats | null>) => T;
export type CopyFilterAsync = CopyFilter<MaybePromise<boolean>>;
export type CopyFilterSync = CopyFilter<boolean>;

export type CopyItem<T extends BigIntStats | null> = {
	path: string;
	stats: T;
};

export type CopyOptions<T extends boolean | Promise<boolean>> = {
	errorOnExist?: boolean;
	filter?: CopyFilter<T>;
	glob?: string | string[] | Globber;
	overwrite?: boolean;
	preserveSymlinks?: boolean;
	preserveTimestamps?: boolean;
};

export type CopyOptionsAsync = CopyOptions<MaybePromise<boolean>>;
export type CopyOptionsSync = CopyOptions<boolean>;
