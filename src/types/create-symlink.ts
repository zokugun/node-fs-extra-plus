import type fs from 'node:fs';

export type CreateSymlinkOptions = {
	overwrite?: boolean;
	type?: fs.symlink.Type;
}
