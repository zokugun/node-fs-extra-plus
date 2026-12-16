import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import fse from '../../src/index.js';

const TEST_DIR = path.join(os.tmpdir(), 'test-fs-extra', 'move-async-unicode-normalization-paths');

// 'é' as one precomposed codepoint (NFC) vs 'e' + combining acute accent (NFD).
// Visually identical, different byte representation.
const nfc = 'café'.normalize('NFC');
const nfd = 'café'.normalize('NFD');
const nfcCapitalized = 'Café'.normalize('NFC');

beforeEach(() => {
	fse.emptyDirSync(TEST_DIR);
});

afterEach(() => fse.removeSync(TEST_DIR));

describe('> when src is a directory', () => {
	it('should move successfully', async () => {
		const source = path.join(TEST_DIR, `${nfd}-dir`);
		const destination = path.join(TEST_DIR, `${nfc}-dir`);

		fse.outputFileSync(path.join(source, 'subdir', 'file.txt'), 'some data');

		const result = await fse.moveAsync(source, destination);
		expect(result.fails).to.be.false;

		expect(fs.existsSync(destination)).to.be.true;
		expect(fs.readFileSync(path.join(destination, 'subdir', 'file.txt'), 'utf8')).to.equals('some data');
	});
});

describe('> when src is a file', () => {
	it('should move successfully', async () => {
		const source = path.join(TEST_DIR, `${nfd}-file`);
		const destination = path.join(TEST_DIR, `${nfc}-file`);

		fse.outputFileSync(source, 'some data');

		const result = await fse.moveAsync(source, destination);
		expect(result.fails).to.be.false;

		expect(fs.existsSync(destination)).to.be.true;
		expect(fs.readFileSync(destination, 'utf8')).to.equals('some data');
	});
});

describe("when there's also a capitalization change", () => {
	describe('> when src is a directory', () => {
		it('should move successfully', async () => {
			const source = path.join(TEST_DIR, `${nfd}-dir`);
			const destination = path.join(TEST_DIR, `${nfcCapitalized}-dir`);

			fse.outputFileSync(path.join(source, 'subdir', 'file.txt'), 'some data');

			const result = await fse.moveAsync(source, destination);
			expect(result.fails).to.be.false;

			expect(fs.existsSync(destination)).to.be.true;
			expect(fs.readFileSync(path.join(destination, 'subdir', 'file.txt'), 'utf8')).to.equals('some data');
		});
	});

	describe('> when src is a file', () => {
		it('should move successfully', async () => {
			const source = path.join(TEST_DIR, `${nfd}-file`);
			const destination = path.join(TEST_DIR, `${nfcCapitalized}-file`);

			fse.outputFileSync(source, 'some data');

			const result = await fse.moveAsync(source, destination);
			expect(result.fails).to.be.false;

			expect(fs.existsSync(destination)).to.be.true;
			expect(fs.readFileSync(destination, 'utf8')).to.equals('some data');
		});
	});
});
