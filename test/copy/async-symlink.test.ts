import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import fse from '../../src/index.js';

const TEST_DIR = path.join(os.tmpdir(), 'test-fs-extra', 'copy-async-symlink');
const source = path.join(TEST_DIR, 'src');
const out = path.join(TEST_DIR, 'out');

beforeEach(async () => {
	await fse.emptyDirAsync(TEST_DIR);

	createFixtures(source);
});

function createFixtures(sourceDir: string) {
	fse.mkdirSync(sourceDir);

	const fooFile = path.join(sourceDir, 'foo');
	const fooFileLink = path.join(sourceDir, 'file-symlink');

	fse.writeFileSync(fooFile, 'foo contents');
	fse.symlinkSync(fooFile, fooFileLink, 'file');

	const dir = path.join(sourceDir, 'dir');
	const dirFile = path.join(dir, 'bar');
	const dirLink = path.join(sourceDir, 'dir-symlink');

	fs.mkdirSync(dir);
	fs.writeFileSync(dirFile, 'bar contents');
	fs.symlinkSync(dir, dirLink, 'dir');
}

afterEach(async () => {
	await fse.removeAsync(TEST_DIR);
});

it('copies symlinks by default', async () => {
	const result = await fse.copyAsync(source, out);
	expect(result.fails).to.be.false;

	expect(fs.readlinkSync(path.join(out, 'file-symlink'))).to.equals(path.join(source, 'foo'));
	expect(fs.readlinkSync(path.join(out, 'dir-symlink'))).to.equals(path.join(source, 'dir'));
});

it('copies file contents when preserveSymlinks=false', async () => {
	const result = await fse.copyAsync(source, out, { preserveSymlinks: false });
	expect(result.fails).to.be.false;

	const fileSymlinkPath = path.join(out, 'file-symlink');
	expect(fs.lstatSync(fileSymlinkPath).isFile()).to.be.true;
	expect(fs.readFileSync(fileSymlinkPath, 'utf8')).to.equals('foo contents');

	const dirSymlinkPath = path.join(out, 'dir-symlink');
	expect(fs.lstatSync(dirSymlinkPath).isDirectory()).to.be.true;
	expect(fs.readdirSync(dirSymlinkPath)).to.eql(['bar']);
});
