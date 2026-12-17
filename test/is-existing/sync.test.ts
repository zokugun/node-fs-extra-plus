import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';

import fse from '../../src/index.js';

const TEST_DIR = path.join(os.tmpdir(), 'test-fs-extra', 'is-existing-sync');

beforeEach(async () => {
	await fse.emptyDirAsync(TEST_DIR);
});

afterEach(async () => {
	await fse.removeAsync(TEST_DIR);
});

it('ok - dir', () => {
	fse.ensureDirSync(path.join(TEST_DIR, 'some-dir'));

	const result = fse.isExistingSync(path.join(TEST_DIR, 'some-dir'));

	expect(result).to.be.true;
});

it('ok - file', () => {
	fse.ensureFileSync(path.join(TEST_DIR, 'some-file.txt'));

	const result = fse.isExistingSync(path.join(TEST_DIR, 'some-file.txt'));

	expect(result).to.be.true;
});

it('fails', () => {
	const result = fse.isExistingSync(path.join(TEST_DIR, 'some-file.txt'));

	expect(result).to.be.false;
});

it('can check a link itself without following a missing target', () => {
	const target = path.join(TEST_DIR, 'target');
	const link = path.join(TEST_DIR, 'dangling');

	fs.mkdirSync(target);
	fs.symlinkSync(target, link, process.platform === 'win32' ? 'junction' : 'dir');
	fs.rmdirSync(target);

	expect(fse.isExistingSync(link, { preserveSymlinks: true })).toBe(true);
	expect(fse.isExistingSync(target, { preserveSymlinks: true })).toBe(false);
	expect(fse.isExistingSync(link)).to.eql(fse.isExistingSync(link, { preserveSymlinks: false }));

	// On POSIX the legacy access and existsSync checks follow the target.
	if (process.platform !== 'win32') {
		expect(fse.pathExistsSync(link).value).toBe(false);
	}
});

it('supports a callback alongside options', () => {
	expect(fse.isExistingSync(TEST_DIR, { preserveSymlinks: true })).toBe(true);
});
