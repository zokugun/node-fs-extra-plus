import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';

import fse from '../../src/index.js';

const TEST_DIR = path.join(os.tmpdir(), 'test-fs-extra', 'path-exists-async');

beforeEach(async () => {
	await fse.emptyDirAsync(TEST_DIR);
});

afterEach(async () => {
	await fse.removeAsync(TEST_DIR);
});

it('should return false if file does not exist', async () => {
	const file = path.join(TEST_DIR, 'somefile');
	const result = await fse.pathExistsAsync(file);

	expect(result.value).to.be.false;
});

it('should return true if file does exist', async () => {
	const file = path.join(TEST_DIR, 'exists');

	await fse.ensureFileAsync(file);

	const result = await fse.pathExistsAsync(file);
	expect(result.value).to.be.true;
});

it('can check a link itself without following a missing target', async () => {
	const target = path.join(TEST_DIR, 'target');
	const link = path.join(TEST_DIR, 'dangling');

	fs.mkdirSync(target);
	fs.symlinkSync(target, link, process.platform === 'win32' ? 'junction' : 'dir');
	fs.rmdirSync(target);

	expect((await fse.pathExistsAsync(link, { preserveSymlinks: true })).value).toBe(true);
	expect((await fse.pathExistsAsync(target, { preserveSymlinks: true })).value).toBe(false);
	expect(await fse.pathExistsAsync(link)).to.eql(await fse.pathExistsAsync(link, { preserveSymlinks: false }));

	// On POSIX the legacy access and existsSync checks follow the target.
	if (process.platform !== 'win32') {
		expect(fse.pathExistsSync(link).value).toBe(false);
	}
});

it('supports a callback alongside options', async () => {
	expect((await fse.pathExistsAsync(TEST_DIR, { preserveSymlinks: true })).value).toBe(true);
});
