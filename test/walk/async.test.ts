import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import fse, { type WalkOptionsAsync, type WalkItem } from '../../src/index.js';

function absolute(pathname: string): string {
	return path.join(TEST_DIR, pathname);
}

const TEST_DIR = path.join(os.tmpdir(), 'test-fs-extra', 'walk-async');
const DIR_NAMES = ['dir1', 'dir2', path.join('dir2', 'dir2_1'), path.join('dir2', 'dir2_1', 'dir2_1_1')];
const DIR_PATHS = DIR_NAMES.map(absolute);
const FILE_NAMES = [path.join('dir1', 'file1_2'), path.join('dir2', 'dir2_1', 'file2_1_1'), 'file1'];
const FILE_PATHS = FILE_NAMES.map(absolute);

beforeEach(async () => {
	await fse.emptyDirAsync(TEST_DIR);

	for(const file of FILE_PATHS) {
		fse.ensureFileSync(file);
	}

	for(const dir of DIR_PATHS) {
		fse.ensureDirSync(dir);
	}
});

afterEach(async () => {
	await fse.removeAsync(TEST_DIR);
});

it('should return an error if the source dir does not exist', async () => {
	const result = await fse.walkAsync('dirDoesNotExist');

	expect(result.fails).to.be.true;
	expect(result.error!.code).to.equals('ENOENT');
});

it('should return an error if the source is not a dir', async () => {
	const result = await fse.walkAsync(FILE_PATHS[0]);

	expect(result.fails).to.be.true;
	expect(result.error!.code).to.equals('ENOTDIR');
});

it('should return all items of a dir containing path and stats object', async () => {
	const paths = [
		{ path: DIR_NAMES[0], stats: fs.statSync(DIR_PATHS[0], { bigint: true }) },
		{ path: FILE_NAMES[0], stats: fs.statSync(FILE_PATHS[0], { bigint: true }) },
		{ path: DIR_NAMES[1], stats: fs.statSync(DIR_PATHS[1], { bigint: true }) },
		{ path: DIR_NAMES[2], stats: fs.statSync(DIR_PATHS[2], { bigint: true }) },
		{ path: DIR_NAMES[3], stats: fs.statSync(DIR_PATHS[3], { bigint: true }) },
		{ path: FILE_NAMES[1], stats: fs.statSync(FILE_PATHS[1], { bigint: true }) },
		{ path: FILE_NAMES[2], stats: fs.statSync(FILE_PATHS[2], { bigint: true }) },
	];

	const result = await fse.walkAsync(TEST_DIR);
	expect(result.fails).to.be.false;

	let index = 0;

	for await (const item of result.value!) {
		expect(item.fails).to.be.false;
		expect(item.value!.path).to.equals(paths[index].path);
		expect(item.value!.stats).toBeCloseToBigIntStats(paths[index].stats, 10);

		index += 1;
	}

	expect(index).to.be.greaterThan(0);
});

it('should return only files if opts.onlyFiles is true', async () => {
	const filesOnly = [
		{ path: FILE_NAMES[0], stats: fs.statSync(FILE_PATHS[0], { bigint: true }) },
		{ path: FILE_NAMES[1], stats: fs.statSync(FILE_PATHS[1], { bigint: true }) },
		{ path: FILE_NAMES[2], stats: fs.statSync(FILE_PATHS[2], { bigint: true }) },
	];

	const result = await fse.walkAsync(TEST_DIR, { onlyFiles: true });
	expect(result.fails).to.be.false;

	let index = 0;

	for await (const item of result.value!) {
		expect(item.fails).to.be.false;
		expect(item.value!.path).to.equals(filesOnly[index].path);
		expect(item.value!.stats).toBeCloseToBigIntStats(filesOnly[index].stats, 10);

		index += 1;
	}

	expect(index).to.be.greaterThan(0);
});

it('should return only dirs if opts.onlyDirectories is true', async () => {
	const directoriesOnly = [
		{ path: DIR_NAMES[0], stats: fs.statSync(DIR_PATHS[0], { bigint: true }) },
		{ path: DIR_NAMES[1], stats: fs.statSync(DIR_PATHS[1], { bigint: true }) },
		{ path: DIR_NAMES[2], stats: fs.statSync(DIR_PATHS[2], { bigint: true }) },
		{ path: DIR_NAMES[3], stats: fs.statSync(DIR_PATHS[3], { bigint: true }) },
	];

	const result = await fse.walkAsync(TEST_DIR, { onlyDirectories: true });
	expect(result.fails).to.be.false;

	let index = 0;

	for await (const item of result.value!) {
		expect(item.fails).to.be.false;
		expect(item.value!.path).to.equals(directoriesOnly[index].path);
		expect(item.value!.stats).toBeCloseToBigIntStats(directoriesOnly[index].stats, 10);

		index += 1;
	}

	expect(index).to.be.greaterThan(0);
});

it('should honor opts.absolute is true', async () => {
	const paths = [
		{ path: DIR_PATHS[0], stats: fs.statSync(DIR_PATHS[0], { bigint: true }) },
		{ path: FILE_PATHS[0], stats: fs.statSync(FILE_PATHS[0], { bigint: true }) },
		{ path: DIR_PATHS[1], stats: fs.statSync(DIR_PATHS[1], { bigint: true }) },
		{ path: DIR_PATHS[2], stats: fs.statSync(DIR_PATHS[2], { bigint: true }) },
		{ path: DIR_PATHS[3], stats: fs.statSync(DIR_PATHS[3], { bigint: true }) },
		{ path: FILE_PATHS[1], stats: fs.statSync(FILE_PATHS[1], { bigint: true }) },
		{ path: FILE_PATHS[2], stats: fs.statSync(FILE_PATHS[2], { bigint: true }) },
	];

	const result = await fse.walkAsync(TEST_DIR, { absolute: true });
	expect(result.fails).to.be.false;

	let index = 0;

	for await (const item of result.value!) {
		expect(item.fails).to.be.false;
		expect(item.value!.path).to.equals(paths[index].path);
		expect(item.value!.stats).toBeCloseToBigIntStats(paths[index].stats, 10);

		index += 1;
	}

	expect(index).to.be.greaterThan(0);
});

it('should honor opts.markDirectories is true', async () => {
	const paths = [
		{ path: `${DIR_NAMES[0]}${path.sep}`, stats: fs.statSync(DIR_PATHS[0], { bigint: true }) },
		{ path: FILE_NAMES[0], stats: fs.statSync(FILE_PATHS[0], { bigint: true }) },
		{ path: `${DIR_NAMES[1]}${path.sep}`, stats: fs.statSync(DIR_PATHS[1], { bigint: true }) },
		{ path: `${DIR_NAMES[2]}${path.sep}`, stats: fs.statSync(DIR_PATHS[2], { bigint: true }) },
		{ path: `${DIR_NAMES[3]}${path.sep}`, stats: fs.statSync(DIR_PATHS[3], { bigint: true }) },
		{ path: FILE_NAMES[1], stats: fs.statSync(FILE_PATHS[1], { bigint: true }) },
		{ path: FILE_NAMES[2], stats: fs.statSync(FILE_PATHS[2], { bigint: true }) },
	];

	const result = await fse.walkAsync(TEST_DIR, { markDirectories: true });
	expect(result.fails).to.be.false;

	let index = 0;

	for await (const item of result.value!) {
		expect(item.fails).to.be.false;
		expect(item.value!.path).to.equals(paths[index].path);
		expect(item.value!.stats).toBeCloseToBigIntStats(paths[index].stats, 10);

		index += 1;
	}

	expect(index).to.be.greaterThan(0);
});

it('should honor opts.onlyFiles is true and with sorter', async () => {
	const filesOnly = [
		{ path: FILE_NAMES[2], stats: fs.statSync(FILE_PATHS[2], { bigint: true }) },
		{ path: FILE_NAMES[1], stats: fs.statSync(FILE_PATHS[1], { bigint: true }) },
		{ path: FILE_NAMES[0], stats: fs.statSync(FILE_PATHS[0], { bigint: true }) },
	];

	const result = await fse.walkAsync(TEST_DIR, { onlyFiles: true, sorter: (a, b) => b.localeCompare(a) });
	expect(result.fails).to.be.false;

	let index = 0;

	for await (const item of result.value!) {
		expect(item.fails).to.be.false;
		expect(item.value!.path).to.equals(filesOnly[index].path);
		expect(item.value!.stats).to.eql(filesOnly[index].stats);

		index += 1;
	}

	expect(index).to.be.greaterThan(0);
});

describe('when opts.filter is true', () => {
	it('should filter based on path', async () => {
		const f1 = path.join(TEST_DIR, 'foo.js');
		const f2 = path.join(TEST_DIR, 'bar.js');
		fse.ensureFileSync(f1);
		fse.ensureFileSync(f2);

		const paths = [{ path: 'foo.js', stats: fs.statSync(f1, { bigint: true }) }];
		const filter = (item: WalkItem) => path.basename(item.path).includes('foo');

		const result = await fse.walkAsync(TEST_DIR, { filter });
		expect(result.fails).to.be.false;

		let index = 0;

		for await (const item of result.value!) {
			expect(item.fails).to.be.false;
			expect(item.value!.path).to.equals(paths[index].path);
			expect(item.value!.stats).to.eql(paths[index].stats);

			index += 1;
		}

		expect(index).to.be.greaterThan(0);
	});

	it('should filter based on stats', async () => {
		const f1 = path.join(TEST_DIR, 'bar.js');
		const f2 = path.join(TEST_DIR, 'foo.js');
		fse.outputFileSync(f1, 'test file 1 contents');
		fse.outputFileSync(f2, 'test file 2 contents');

		const paths = [
			{ path: 'bar.js', stats: fs.statSync(f1, { bigint: true }) },
			{ path: 'foo.js', stats: fs.statSync(f2, { bigint: true }) },
		];

		const filter = (item: WalkItem) => item.stats.isFile() && item.stats.size > 0;

		const result = await fse.walkAsync(TEST_DIR, { filter });
		expect(result.fails).to.be.false;

		let index = 0;

		for await (const item of result.value!) {
			expect(item.fails).to.be.false;
			expect(item.value!.path).to.equals(paths[index].path);
			expect(item.value!.stats).to.eql(paths[index].stats);

			index += 1;
		}

		expect(index).to.be.greaterThan(0);
	});

	it('should filter based on both path and stats', async () => {
		const f1 = path.join(TEST_DIR, 'foo.js');
		const f2 = path.join(TEST_DIR, 'bar.js');
		fse.outputFileSync(f1, 'test file 1 contents');
		fse.outputFileSync(f2, 'test file 2 contents');

		const paths = [{ path: 'foo.js', stats: fs.statSync(f1, { bigint: true }) }];
		const filter = (item: WalkItem) => path.basename(item.path).includes('foo') && item.stats.isFile() && item.stats.size > 0;

		const result = await fse.walkAsync(TEST_DIR, { filter });
		expect(result.fails).to.be.false;

		let index = 0;

		for await (const item of result.value!) {
			expect(item.fails).to.be.false;
			expect(item.value!.path).to.equals(paths[index].path);
			expect(item.value!.stats).to.eql(paths[index].stats);

			index += 1;
		}

		expect(index).to.be.greaterThan(0);
	});

	it('should ignore hidden directories', async () => {
		const dir1 = path.join(TEST_DIR, '.dir1');
		const dir2 = path.join(TEST_DIR, '.dir2');
		fse.ensureDirSync(dir1);
		fse.ensureDirSync(dir2);

		const filter = (item: WalkItem) => !path.basename(item.path).startsWith('.');

		const result = await fse.walkAsync(TEST_DIR, { filter });
		expect(result.fails).to.be.false;

		let index = 0;

		for await (const item of result.value!) {
			expect(item.value!.path).to.not.be.equals('.dir1');
			expect(item.value!.path).to.not.be.equals('.dir2');

			index += 1;
		}

		expect(index).to.be.greaterThan(0);
	});

	it('should filter and apply opts.onlyFiles', async () => {
		const f1 = path.join(TEST_DIR, 'bar.js');
		const f2 = path.join(TEST_DIR, 'foo.js');
		fse.outputFileSync(f1, 'test file 1 contents');
		fse.outputFileSync(f2, 'test file 2 contents');

		const paths = [
			{ path: 'bar.js', stats: fs.statSync(f1, { bigint: true }) },
			{ path: 'foo.js', stats: fs.statSync(f2, { bigint: true }) },
		];
		const filter = (item: WalkItem) => item.stats.isFile() && item.stats.size > 0;

		const result = await fse.walkAsync(TEST_DIR, { filter, onlyFiles: true });
		expect(result.fails).to.be.false;

		let index = 0;

		for await (const item of result.value!) {
			expect(item.fails).to.be.false;
			expect(item.value!.path).to.equals(paths[index].path);
			expect(item.value!.stats).to.eql(paths[index].stats);

			index += 1;
		}

		expect(index).to.be.greaterThan(0);
	});

	it('should filter and apply opts.onlyDirectories', async () => {
		const f = path.join(TEST_DIR, 'foo.js');
		const d1 = path.join(TEST_DIR, 'foo');
		const d2 = path.join(TEST_DIR, 'foobar');
		fse.ensureFileSync(f);
		fse.ensureDirSync(d1);
		fse.ensureDirSync(d2);

		const paths = [
			{ path: 'foo', stats: fs.statSync(d1, { bigint: true }) },
			{ path: 'foobar', stats: fs.statSync(d2, { bigint: true }) },
		];

		const filter = (item: WalkItem) => item.path.includes('foo');

		const result = await fse.walkAsync(TEST_DIR, { filter, onlyDirectories: true });
		expect(result.fails).to.be.false;

		let index = 0;

		for await (const item of result.value!) {
			expect(item.fails).to.be.false;
			expect(item.value!.path).to.equals(paths[index].path);
			expect(item.value!.stats).to.eql(paths[index].stats);

			index += 1;
		}

		expect(index).to.be.greaterThan(0);
	});
});

describe('when opts.filter is async', () => {
	it('should filter based on path', async () => {
		const f1 = path.join(TEST_DIR, 'foo.js');
		const f2 = path.join(TEST_DIR, 'bar.js');
		fse.ensureFileSync(f1);
		fse.ensureFileSync(f2);

		const paths = [{ path: 'foo.js', stats: fs.statSync(f1, { bigint: true }) }];
		const filter = async (item: WalkItem) => path.basename(item.path).includes('foo');

		const result = await fse.walkAsync(TEST_DIR, { filter });
		expect(result.fails).to.be.false;

		let index = 0;

		for await (const item of result.value!) {
			expect(item.fails).to.be.false;
			expect(item.value!.path).to.equals(paths[index].path);
			expect(item.value!.stats).to.eql(paths[index].stats);

			index += 1;
		}

		expect(index).to.be.greaterThan(0);
	});
});

describe('depth limit', () => {
	async function testMaxDepth(maxDepth: number, expected: string[], options: WalkOptionsAsync = {}) {
		for(const file of [path.join('a', 'b', 'c', 'd.txt'), path.join('a', 'e.jpg'), path.join('h', 'i', 'j', 'k.txt'), path.join('h', 'i', 'l.txt'), path.join('h', 'i', 'm.jpg'), 't.txt']) {
			fse.outputFileSync(path.join(TEST_DIR, file), path.basename(file, path.extname(file)));
		}

		const result = await fse.walkAsync(TEST_DIR, { ...options, maxDepth });
		expect(result.fails).to.be.false;

		let index = 0;

		for await (const item of result.value!) {
			expect(item.fails).to.be.false;
			expect(item.value!.path).to.equals(expected[index]);

			index += 1;
		}

		expect(index).to.equals(expected.length);
	}

	beforeEach(() => {
		fse.emptyDirSync(TEST_DIR);
	});

	it('should honor maxDepth option -1', async () => {
		await testMaxDepth(-1, ['a', path.join('a', 'b'), path.join('a', 'b', 'c'), path.join('a', 'b', 'c', 'd.txt'), path.join('a', 'e.jpg'), 'h', path.join('h', 'i'), path.join('h', 'i', 'j'), path.join('h', 'i', 'j', 'k.txt'), path.join('h', 'i', 'l.txt'), path.join('h', 'i', 'm.jpg'), 't.txt']);
	});

	it('should honor maxDepth option 0', async () => {
		await testMaxDepth(0, ['a', 'h', 't.txt']);
	});

	it('should honor maxDepth option 1', async () => {
		await testMaxDepth(1, ['a', path.join('a', 'b'), path.join('a', 'e.jpg'), 'h', path.join('h', 'i'), 't.txt']);
	});

	it('should honor maxDepth option 2', async () => {
		await testMaxDepth(2, ['a', path.join('a', 'b'), path.join('a', 'b', 'c'), path.join('a', 'e.jpg'), 'h', path.join('h', 'i'), path.join('h', 'i', 'j'), path.join('h', 'i', 'l.txt'), path.join('h', 'i', 'm.jpg'), 't.txt']);
	});

	it('should honor maxDepth option 3', async () => {
		await testMaxDepth(3, ['a', path.join('a', 'b'), path.join('a', 'b', 'c'), path.join('a', 'b', 'c', 'd.txt'), path.join('a', 'e.jpg'), 'h', path.join('h', 'i'), path.join('h', 'i', 'j'), path.join('h', 'i', 'j', 'k.txt'), path.join('h', 'i', 'l.txt'), path.join('h', 'i', 'm.jpg'), 't.txt']);
	});

	it('should honor maxDepth option -1 with onlyFiles = true', async () => {
		await testMaxDepth(-1, [path.join('a', 'b', 'c', 'd.txt'), path.join('a', 'e.jpg'), path.join('h', 'i', 'j', 'k.txt'), path.join('h', 'i', 'l.txt'), path.join('h', 'i', 'm.jpg'), 't.txt'], { onlyFiles: true });
	});

	it('should honor maxDepth option 0 with onlyFiles = true', async () => {
		await testMaxDepth(0, ['t.txt'], { onlyFiles: true });
	});

	it('should honor maxDepth option 1 with onlyFiles = true', async () => {
		await testMaxDepth(1, [path.join('a', 'e.jpg'), 't.txt'], { onlyFiles: true });
	});

	it('should honor maxDepth option -1 with onlyFiles = true and with a filter to search for a specific file', async () => {
		const filter = (item: WalkItem) => item.stats.isDirectory() || path.basename(item.path) === 'k.txt';

		await testMaxDepth(-1, [path.join('h', 'i', 'j', 'k.txt')], { onlyFiles: true, filter });
	});

	it('should return all files except under filtered out directory', async () => {
		const filter = (item: WalkItem) => !item.stats.isDirectory() || (item.stats.isDirectory() && path.basename(item.path) !== 'h');

		await testMaxDepth(-1, [path.join('a', 'b', 'c', 'd.txt'), path.join('a', 'e.jpg'), 't.txt'], { onlyFiles: true, filter });
	});
});

describe('traverse all', () => {
	async function testTraverseAll(options: WalkOptionsAsync, expected) {
		for(const file of [path.join('a', 'b', 'c', 'd.txt'), path.join('a', 'e.jpg'), path.join('h', 'i', 'j', 'k.txt'), path.join('h', 'i', 'l.txt'), path.join('h', 'i', 'm.jpg'), 't.txt']) {
			fse.outputFileSync(path.join(TEST_DIR, file), path.basename(file, path.extname(file)));
		}

		const result = await fse.walkAsync(TEST_DIR, { ...options, traverseAll: true });
		expect(result.fails).to.be.false;

		let index = 0;

		for await (const item of result.value!) {
			expect(item.fails).to.be.false;
			expect(item.value!.path).to.equals(expected[index]);

			index += 1;
		}

		expect(index).to.equals(expected.length);
	}

	beforeEach(() => {
		fse.emptyDirSync(TEST_DIR);
	});

	it('should honor traverseAll option with no filter & onlyFiles: false', async () => {
		await testTraverseAll({ onlyFiles: false }, ['a', path.join('a', 'b'), path.join('a', 'b', 'c'), path.join('a', 'b', 'c', 'd.txt'), path.join('a', 'e.jpg'), 'h', path.join('h', 'i'), path.join('h', 'i', 'j'), path.join('h', 'i', 'j', 'k.txt'), path.join('h', 'i', 'l.txt'), path.join('h', 'i', 'm.jpg'), 't.txt']);
	});

	it('should honor traverseAll option with no filter & onlyFiles: true', async () => {
		await testTraverseAll({ onlyFiles: true }, [path.join('a', 'b', 'c', 'd.txt'), path.join('a', 'e.jpg'), path.join('h', 'i', 'j', 'k.txt'), path.join('h', 'i', 'l.txt'), path.join('h', 'i', 'm.jpg'), 't.txt']);
	});

	it('should honor traverseAll option with filter & onlyFiles: true', async () => {
		const filter = (item: WalkItem) => path.extname(item.path) === '.txt';

		await testTraverseAll({ onlyFiles: true, filter }, [path.join('a', 'b', 'c', 'd.txt'), path.join('h', 'i', 'j', 'k.txt'), path.join('h', 'i', 'l.txt'), 't.txt']);
	});

	it('should honor traverseAll option with filter & onlyFiles: false', async () => {
		const filter = (item: WalkItem) => path.basename(item.path) !== 'i' && path.extname(item.path) !== '.txt';

		await testTraverseAll({ onlyFiles: false, filter }, ['a', path.join('a', 'b'), path.join('a', 'b', 'c'), path.join('a', 'e.jpg'), 'h', path.join('h', 'i', 'j'), path.join('h', 'i', 'm.jpg')]);
	});
});

describe('symlinks', () => {
	async function testSymlinks(preserveSymlinks: boolean, expected) {
		for(const file of [path.join('a', 'b', 'c', 'd.txt'), path.join('a', 'e.jpg'), 't.txt']) {
			fse.outputFileSync(path.join(TEST_DIR, file), path.basename(file, path.extname(file)));
		}

		fse.symlinkSync(path.join(TEST_DIR, 'a'), path.join(TEST_DIR, 'h'));

		const result = await fse.walkAsync(TEST_DIR, { preserveSymlinks });
		expect(result.fails).to.be.false;

		let index = 0;

		for await (const item of result.value!) {
			expect(item.fails).to.be.false;
			expect(item.value!.path).to.equals(expected[index]);

			index += 1;
		}

		expect(index).to.equals(expected.length);
	}

	beforeEach(() => {
		fse.emptyDirSync(TEST_DIR);
	});

	it('should honor preserveSymlinks option false', async () => {
		await testSymlinks(false, ['a', path.join('a', 'b'), path.join('a', 'b', 'c'), path.join('a', 'b', 'c', 'd.txt'), path.join('a', 'e.jpg'), 'h', path.join('h', 'b'), path.join('h', 'b', 'c'), path.join('h', 'b', 'c', 'd.txt'), path.join('h', 'e.jpg'), 't.txt']);
	});

	it('should honor preserveSymlinks option true', async () => {
		await testSymlinks(true, ['a', path.join('a', 'b'), path.join('a', 'b', 'c'), path.join('a', 'b', 'c', 'd.txt'), path.join('a', 'e.jpg'), 'h', 't.txt']);
	});
});

describe('collect', () => {
	it('should return all items of a dir containing path and stats object', async () => {
		const paths = [
			{ path: DIR_NAMES[0], stats: fs.statSync(DIR_PATHS[0], { bigint: true }) },
			{ path: FILE_NAMES[0], stats: fs.statSync(FILE_PATHS[0], { bigint: true }) },
			{ path: DIR_NAMES[1], stats: fs.statSync(DIR_PATHS[1], { bigint: true }) },
			{ path: DIR_NAMES[2], stats: fs.statSync(DIR_PATHS[2], { bigint: true }) },
			{ path: DIR_NAMES[3], stats: fs.statSync(DIR_PATHS[3], { bigint: true }) },
			{ path: FILE_NAMES[1], stats: fs.statSync(FILE_PATHS[1], { bigint: true }) },
			{ path: FILE_NAMES[2], stats: fs.statSync(FILE_PATHS[2], { bigint: true }) },
		];

		const result = await fse.walkAsync(TEST_DIR, { collect: true });
		expect(result.fails).to.be.false;

		let index = 0;

		for(const item of result.value!) {
			expect(item.path).to.equals(paths[index].path);
			expect(item.stats).toBeCloseToBigIntStats(paths[index].stats, 10);

			index += 1;
		}

		expect(index).to.be.greaterThan(0);
	});
});
