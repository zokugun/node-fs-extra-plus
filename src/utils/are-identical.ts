import type { BigIntStats, Stats } from 'node:fs';

export function areIdentical(sourceStat: Stats | BigIntStats, destinationStat: Stats | BigIntStats): boolean {
	// stat.dev can be 0n on windows when node version >= 22.x.x
	if(destinationStat.ino === undefined || destinationStat.dev === undefined) return false;
	if(destinationStat.ino !== sourceStat.ino || destinationStat.dev !== sourceStat.dev) return false;

	if(destinationStat.ino === 0n || destinationStat.dev === 0n) {
		return destinationStat.size === sourceStat.size &&
			destinationStat.mode === sourceStat.mode &&
			destinationStat.nlink === sourceStat.nlink &&
			destinationStat.atimeMs === sourceStat.atimeMs &&
			destinationStat.mtimeMs === sourceStat.mtimeMs &&
			destinationStat.ctimeMs === sourceStat.ctimeMs &&
			destinationStat.birthtimeMs === sourceStat.birthtimeMs;
	}

	return true;
}
