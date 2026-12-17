import { Abortable } from 'node:events';

declare module 'fs' {
	interface ReadFileOptions extends Abortable {
		encoding?: BufferEncoding | null | undefined;
		flag?: OpenMode | undefined;
	}
	interface ReadFileOptionsWithStringEncoding extends ReadFileOptions {
		encoding: BufferEncoding;
	}
	interface ReadFileOptionsWithBufferEncoding extends ReadFileOptions {
		encoding?: null | undefined;
	}
	interface ReadFileOptionsWithBuffer<T extends NodeJS.ArrayBufferView>
		extends ReadFileOptionsWithBufferEncoding
	{
		buffer: T | ((size: number) => T);
	}
}
