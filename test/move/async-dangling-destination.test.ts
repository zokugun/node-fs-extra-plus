import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import fse from '../../src/index.js';

const TEST_DIR = path.join(os.tmpdir(), 'test-fs-extra', 'move-async-dangling-destination');
const SOURCE = path.join(TEST_DIR, 'source');
const DESTINATION = path.join(TEST_DIR, 'dest');

beforeEach(async () => {
	await fse.emptyDirAsync(TEST_DIR);

	fse.writeFileSync(path.join(TEST_DIR, 'target'), 'original source data');
	fse.symlinkSync('target', SOURCE);
	fse.symlinkSync('missing-target', DESTINATION);
});

afterEach(async () => {
	await fse.removeAsync(TEST_DIR);
});

it('should not overwrite the destination by default', async () => {
	const result = await fse.moveAsync(SOURCE, DESTINATION);
	expect(result.fails).to.be.true;
	expect(result.error!.message).to.equals('destination already exists.');

	expect(fs.readlinkSync(DESTINATION)).to.equals('missing-target');
	expect(fs.readlinkSync(SOURCE)).to.equals('target');
	expect(fs.readFileSync(SOURCE, 'utf8')).to.equals('original source data');
});

it('should not overwrite if overwrite = false', async () => {
	const result = await fse.moveAsync(SOURCE, DESTINATION, { overwrite: false });
	expect(result.fails).to.be.true;
	expect(result.error!.message).to.equals('destination already exists.');

	expect(fs.readlinkSync(DESTINATION)).to.equals('missing-target');
	expect(fs.readlinkSync(SOURCE)).to.equals('target');
	expect(fs.readFileSync(SOURCE, 'utf8')).to.equals('original source data');
});

it('should overwrite if overwrite = true', async () => {
	const result = await fse.moveAsync(SOURCE, DESTINATION, { overwrite: true });
	expect(result.fails).to.be.false;

	expect(fs.existsSync(SOURCE)).to.be.false;
	expect(fs.readlinkSync(DESTINATION)).to.equals('target');
	expect(fs.readFileSync(DESTINATION, 'utf8')).to.equals('original source data');
});
