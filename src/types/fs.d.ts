declare module "fs" {
	import { NonSharedBuffer } from "node:buffer";
	
	import * as stream from "node:stream";
	
	import { Abortable, EventEmitter } from "node:events";
	
	import { URL } from "node:url";
	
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
	
	interface ReadFileOptionsWithBuffer<T extends NodeJS.ArrayBufferView> extends ReadFileOptionsWithBufferEncoding {
	    buffer: T | ((size: number) => T);
	}
	
	// Generated declarations: do not edit below this line.
	
	export interface StatsFsBase<T> {
	    /** Fundamental file system block size. */
	    frsize: T;
	}
	
	export interface FSWatcher extends EventEmitter {
	    addListener(event: "change", listener: (eventType: string, filename: string | NonSharedBuffer) => void): this;
	    on(event: "change", listener: (eventType: string, filename: string | NonSharedBuffer) => void): this;
	    once(event: "change", listener: (eventType: string, filename: string | NonSharedBuffer) => void): this;
	    prependListener(event: "change", listener: (eventType: string, filename: string | NonSharedBuffer) => void): this;
	    prependOnceListener(event: "change", listener: (eventType: string, filename: string | NonSharedBuffer) => void): this;
	}
	
	export interface Utf8StreamOptions {
	    /**
	     * Appends writes to dest file instead of truncating it.
	     * @default true
	     */
	    append?: boolean | undefined;
	    /**
	     * Which type of data you can send to the write
	     * function, supported values are `'utf8'` or `'buffer'`.
	     * @default 'utf8'
	     */
	    contentMode?: "utf8" | "buffer" | undefined;
	    /**
	     * A path to a file to be written to (mode controlled by the
	     * append option).
	     */
	    dest?: string | undefined;
	    /**
	     * A file descriptor, something that is returned by `fs.open()`
	     * or `fs.openSync()`.
	     */
	    fd?: number | undefined;
	    /**
	     * An object that has the same API as the `fs` module, useful
	     * for mocking, testing, or customizing the behavior of the stream.
	     */
	    fs?: object | undefined;
	    /**
	     * Perform a `fs.fsyncSync()` every time a write is
	     * completed.
	     */
	    fsync?: boolean | undefined;
	    /**
	     * The maximum length of the internal buffer. If a write
	     * operation would cause the buffer to exceed `maxLength`, the data written is
	     * dropped and a drop event is emitted with the dropped data
	     */
	    maxLength?: number | undefined;
	    /**
	     * The maximum number of bytes that can be written;
	     * @default 16384
	     */
	    maxWrite?: number | undefined;
	    /**
	     * The minimum length of the internal buffer that is
	     * required to be full before flushing.
	     */
	    minLength?: number | undefined;
	    /**
	     * Ensure directory for `dest` file exists when true.
	     * @default false
	     */
	    mkdir?: boolean | undefined;
	    /**
	     * Specify the creating file mode (see `fs.open()`).
	     */
	    mode?: number | string | undefined;
	    /**
	     * Calls flush every `periodicFlush` milliseconds.
	     */
	    periodicFlush?: number | undefined;
	    /**
	     * A function that will be called when `write()`,
	     * `writeSync()`, or `flushSync()` encounters an `EAGAIN` or `EBUSY` error.
	     * If the return value is `true` the operation will be retried, otherwise it
	     * will bubble the error. The `err` is the error that caused this function to
	     * be called, `writeBufferLen` is the length of the buffer that was written,
	     * and `remainingBufferLen` is the length of the remaining buffer that the
	     * stream did not try to write.
	     */
	    retryEAGAIN?: ((err: Error | null, writeBufferLen: number, remainingBufferLen: number) => boolean) | undefined;
	    /**
	     * Perform writes synchronously.
	     */
	    sync?: boolean | undefined;
	}
	
	/**
	 * The Keys are events of the ReadStream and the values are the functions that are called when the event is emitted.
	 */
	type ReadStreamEvents = {
	    close: () => void;
	    data: (chunk: Buffer | string) => void;
	    end: () => void;
	    error: (err: Error) => void;
	    open: (fd: number) => void;
	    pause: () => void;
	    readable: () => void;
	    ready: () => void;
	    resume: () => void;
	} & CustomEvents;
	
	/**
	 * string & {} allows to allow any kind of strings for the event
	 * but still allows to have auto completion for the normal events.
	 */
	type CustomEvents = {
	    [Key in string & {} | symbol]: (...args: any[]) => void;
	};
	
	/**
	 * The Keys are events of the WriteStream and the values are the functions that are called when the event is emitted.
	 */
	type WriteStreamEvents = {
	    close: () => void;
	    drain: () => void;
	    error: (err: Error) => void;
	    finish: () => void;
	    open: (fd: number) => void;
	    pipe: (src: stream.Readable) => void;
	    ready: () => void;
	    unpipe: (src: stream.Readable) => void;
	} & CustomEvents;
	
	export interface DisposableTempDir extends Disposable {
	    /**
	     * The path of the created directory.
	     */
	    path: string;
	    /**
	     * A function which removes the created directory.
	     */
	    remove(): void;
	    /**
	     * The same as `remove`.
	     */
	    [Symbol.dispose](): void;
	}
	
	export interface WriteOptions {
	    /**
	     * @default null
	     */
	    position?: number | null | undefined;
	}
	
	export interface ReadOptions {
	    /**
	     * @default 0
	     */
	    offset?: number | undefined;
	    /**
	     * @default `length of buffer`
	     */
	    length?: number | undefined;
	    /**
	     * @default null
	     */
	    position?: ReadPosition | null | undefined;
	}
	
	export interface ReadOptionsWithBuffer<T extends NodeJS.ArrayBufferView> extends ReadOptions {
	    buffer?: T | undefined;
	}
	
	export interface ReadFileSyncOptions {
	    encoding?: BufferEncoding | null | undefined;
	    flag?: OpenMode | undefined;
	}
	
	export interface ReadFileSyncOptionsWithStringEncoding extends ReadFileSyncOptions {
	    encoding: BufferEncoding;
	}
	
	export interface ReadFileSyncOptionsWithBufferEncoding extends ReadFileSyncOptions {
	    encoding?: null | undefined;
	}
	
	export interface ReadFileSyncOptionsWithBuffer<T extends NodeJS.ArrayBufferView> extends ReadFileSyncOptionsWithBufferEncoding {
	    buffer: T | ((size: number) => T);
	}
	
	type WatchIgnorePredicate = string | RegExp | ((filename: string) => boolean);
	
	export interface WatchOptions extends Abortable {
	    ignore?: WatchIgnorePredicate | readonly WatchIgnorePredicate[] | undefined;
	}
	
	export interface WatchOptionsWithBufferEncoding extends WatchOptions {
	    encoding: "buffer";
	}
	
	export interface WatchOptionsWithStringEncoding extends WatchOptions {
	    encoding?: BufferEncoding | undefined;
	}
	
	interface StreamOptions {
	    signal?: AbortSignal | null | undefined;
	}
	
	interface WriteStreamOptions extends StreamOptions {
	    flush?: boolean | undefined;
	}
	
	// Providing a default type parameter doesn't provide true BC for userland consumers, but at least suppresses TS2314
	// TODO: remove default in future major version
	export interface WriteVResult<T extends readonly NodeJS.ArrayBufferView[] = NodeJS.ArrayBufferView[]> {
	    buffers: T;
	}
	
	// Providing a default type parameter doesn't provide true BC for userland consumers, but at least suppresses TS2314
	// TODO: remove default in future major version
	export interface ReadVResult<T extends readonly NodeJS.ArrayBufferView[] = NodeJS.ArrayBufferView[]> {
	    buffers: T;
	}
	
	export interface OpenAsBlobOptions {
	    /**
	     * An optional mime type for the blob.
	     *
	     * @default 'undefined'
	     */
	    type?: string | undefined;
	}
	
	export interface OpenDirOptions {
	    /**
	     * @default false
	     */
	    recursive?: boolean | undefined;
	}
	
	export interface StatOptions {
	    throwIfNoEntry?: boolean | undefined;
	}
	
	interface CopyOptionsBase {
	    /**
	     * Dereference symlinks
	     * @default false
	     */
	    dereference?: boolean | undefined;
	    /**
	     * When `force` is `false`, and the destination
	     * exists, throw an error.
	     * @default false
	     */
	    errorOnExist?: boolean | undefined;
	    /**
	     * Overwrite existing file or directory. _The copy
	     * operation will ignore errors if you set this to false and the destination
	     * exists. Use the `errorOnExist` option to change this behavior.
	     * @default true
	     */
	    force?: boolean | undefined;
	    /**
	     * Modifiers for copy operation. See `mode` flag of {@link copyFileSync()}
	     */
	    mode?: number | undefined;
	    /**
	     * When `true` timestamps from `src` will
	     * be preserved.
	     * @default false
	     */
	    preserveTimestamps?: boolean | undefined;
	    /**
	     * Copy directories recursively.
	     * @default false
	     */
	    recursive?: boolean | undefined;
	    /**
	     * When true, path resolution for symlinks will be skipped
	     * @default false
	     */
	    verbatimSymlinks?: boolean | undefined;
	}
	
	export interface CopyOptions extends CopyOptionsBase {
	    /**
	     * Function to filter copied files/directories. Return
	     * `true` to copy the item, `false` to ignore it.
	     */
	    filter?: ((source: string, destination: string) => boolean | Promise<boolean>) | undefined;
	}
	
	export interface CopySyncOptions extends CopyOptionsBase {
	    /**
	     * Function to filter copied files/directories. Return
	     * `true` to copy the item, `false` to ignore it.
	     */
	    filter?: ((source: string, destination: string) => boolean) | undefined;
	}
	
	// TODO: collapse
	interface _GlobOptions<T extends Dirent | string> {
	    /**
	     * Current working directory.
	     * @default process.cwd()
	     */
	    cwd?: string | URL | undefined;
	    /**
	     * Function to filter out files/directories or a
	     * list of glob patterns to be excluded. If a function is provided, return
	     * `true` to exclude the item, `false` to include it.
	     * If a string array is provided, each string should be a glob pattern that
	     * specifies paths to exclude. Note: Negation patterns (e.g., '!foo.js') are
	     * not supported.
	     * @default undefined
	     */
	    exclude?: ((fileName: T) => boolean) | readonly string[] | undefined;
	    /**
	     * When `true`, symbolic links to directories are
	     * followed while expanding `**` patterns.
	     * @default false
	     */
	    followSymlinks?: boolean | undefined;
	    /**
	     * `true` if the glob should return paths as `Dirent`s, `false` otherwise.
	     * @default false
	     * @since v22.2.0
	     */
	    withFileTypes?: boolean | undefined;
	}
	
	export interface GlobOptions extends _GlobOptions<Dirent | string> {
	}
	
	export interface GlobOptionsWithFileTypes extends _GlobOptions<Dirent> {
	    withFileTypes: true;
	}
	
	export interface GlobOptionsWithoutFileTypes extends _GlobOptions<string> {
	    withFileTypes?: false | undefined;
	}
}
