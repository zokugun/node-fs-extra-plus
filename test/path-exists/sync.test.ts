import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';

import fse from '../../src/index.js';

const TEST_DIR = path.join(os.tmpdir(), 'test-fs-extra', 'path-exists-sync');

beforeEach(async () => {
	await fse.emptyDirAsync(TEST_DIR);
});

afterEach(async () => {
	await fse.removeAsync(TEST_DIR);
});

it('should return false if file does not exist', () => {
	const file = path.join(TEST_DIR, 'somefile');
	const result = fse.pathExistsSync(file);

	expect(result.value).to.be.false;
});

it('should return true if file does exist', () => {
	const file = path.join(TEST_DIR, 'exists');

	fse.ensureFileSync(file);

	const result = fse.pathExistsSync(file);
	expect(result.value).to.be.true;
});

it('can check a link itself without following a missing target', () => {
	const target = path.join(TEST_DIR, 'target');
	const link = path.join(TEST_DIR, 'dangling');

	fs.mkdirSync(target);
	fs.symlinkSync(target, link, process.platform === 'win32' ? 'junction' : 'dir');
	fs.rmdirSync(target);

	expect(fse.pathExistsSync(link, { preserveSymlinks: true }).value).toBe(true);
	expect(fse.pathExistsSync(target, { preserveSymlinks: true }).value).toBe(false);
	expect(fse.pathExistsSync(link)).to.eql(fse.pathExistsSync(link, { preserveSymlinks: false }));

	// On POSIX the legacy access and existsSync checks follow the target.
	if (process.platform !== 'win32') {
		expect(fse.pathExistsSync(link).value).toBe(false);
	}
});

it('supports a callback alongside options', () => {
	expect(fse.pathExistsSync(TEST_DIR, { preserveSymlinks: true }).value).toBe(true);
});
