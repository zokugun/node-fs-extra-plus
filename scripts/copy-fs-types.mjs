import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

const source = resolve('src/types/fs.d.ts');

for (const format of ['cjs', 'esm']) {
	copyFileSync(source, resolve(`lib/${format}/types/fs.d.ts`));
}
