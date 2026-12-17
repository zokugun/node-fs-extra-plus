import { expect, expectTypeOf, it } from 'vitest';

import fse from '../../lib/esm/async.mjs';

it('readFile - utf8', async () => { // {{{
	const result = await fse.readFile(__filename, 'utf8');

	expect(result.fails).to.be.false;
	expect(result.value!).toBeTypeOf('string');

	expectTypeOf(result.value!).toBeString();
}); // }}
