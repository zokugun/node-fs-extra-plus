Type and Property Details
=========================

Table of contents
-----------------

- [Result types](#result-types)
   - [`FsResult<T>`](#FsResult)
   - [`FsVoidResult`](#FsVoidResult)
- [Classes and errors](#classes-and-errors)
   - [`Dir`](#Dir)
      - [`Dir.read`](#Dir.read)
      - [`Dir.readSync`](#Dir.readSync)
      - [`Dir.close`](#Dir.close)
      - [`Dir.closeSync`](#Dir.closeSync)
   - [`FileHandle`](#FileHandle)
      - [`FileHandle.appendFile`](#FileHandle.appendFile)
      - [`FileHandle.chown`](#FileHandle.chown)
      - [`FileHandle.chmod`](#FileHandle.chmod)
      - [`FileHandle.close`](#FileHandle.close)
      - [`FileHandle.createReadStream`](#FileHandle.createReadStream)
      - [`FileHandle.createWriteStream`](#FileHandle.createWriteStream)
      - [`FileHandle.datasync`](#FileHandle.datasync)
      - [`FileHandle.sync`](#FileHandle.sync)
      - [`FileHandle.read`](#FileHandle.read)
      - [`FileHandle.readFile`](#FileHandle.readFile)
      - [`FileHandle.readableWebStream`](#FileHandle.readableWebStream)
      - [`FileHandle.readLines`](#FileHandle.readLines)
      - [`FileHandle.readv`](#FileHandle.readv)
      - [`FileHandle.stat`](#FileHandle.stat)
      - [`FileHandle.truncate`](#FileHandle.truncate)
      - [`FileHandle.utimes`](#FileHandle.utimes)
      - [`FileHandle.write`](#FileHandle.write)
      - [`FileHandle.writeFile`](#FileHandle.writeFile)
      - [`FileHandle.writev`](#FileHandle.writev)
   - [`FsError`](#FsError)

Result types
------------

### <a id="FsResult"></a>FsResult<T>

Discriminated result returned by fallible filesystem operations, containing either a success value or an error.

| Parameter / property | Type | Default | Description |
| -------------------- | ---- | ------- | ----------- |
| `T` | generic type parameter | n/a | Type of the success value. |
| `fails` | `boolean` | n/a | True when the result contains an error. |
| `value` | `T` | n/a | Success value, read when `fails` is false. |
| `error` | `FsError \| NodeJS.ErrnoException` | n/a | Failure value, read when `fails` is true. |

### <a id="FsVoidResult"></a>FsVoidResult

Result shape for filesystem operations that do not return a value.

| Property | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fails` | `boolean` | n/a | True when the operation failed. |
| `error` | `FsError \| NodeJS.ErrnoException` | n/a | Failure value when `fails` is true. |

Classes and errors
------------------

### <a id="Dir"></a>Dir

Directory-handle wrapper returned by `openDir`.

| Property | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `[Symbol.asyncIterator]` | `AsyncIterableIterator<Dirent>` | n/a | Iterate directory entries asynchronously. |
| `[Symbol.asyncDispose]` | `() => Promise<void>` | n/a | Close during asynchronous disposal. |
| `[Symbol.dispose]` | `() => void` | n/a | Close during synchronous disposal. |

#### <a id="Dir.read"></a>Dir.read

Reads the next directory entry asynchronously, returning `null` at the end.

#### <a id="Dir.readSync"></a>Dir.readSync

Reads the next directory entry synchronously, returning `null` at the end.

#### <a id="Dir.close"></a>Dir.close

Closes the directory handle asynchronously.

#### <a id="Dir.closeSync"></a>Dir.closeSync

Closes the directory handle synchronously.

### <a id="FileHandle"></a>FileHandle

Wrapper around Node.js `FileHandle`; methods return Results.

| Property | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fd` | `number` | n/a | Read-only numeric file descriptor. |
| `[Symbol.asyncDispose]` | `() => Promise<FsVoidResult>` | n/a | Close during asynchronous disposal. |

#### <a id="FileHandle.appendFile"></a>FileHandle.appendFile

Appends data to the open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `data` | `string \| Uint8Array` | required | Data to append. |
| `options` | `ObjectEncodingOptions & Abortable \| BufferEncoding \| null` | `undefined` | Encoding and abort settings. |

#### <a id="FileHandle.chown"></a>FileHandle.chown

Changes the owner and group of the open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `uid` | `number` | required | New user ID. |
| `gid` | `number` | required | New group ID. |

#### <a id="FileHandle.chmod"></a>FileHandle.chmod

Changes the permissions of the open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `mode` | `Mode` | required | New permissions. |

#### <a id="FileHandle.close"></a>FileHandle.close

Closes the file handle.

#### <a id="FileHandle.createReadStream"></a>FileHandle.createReadStream

Creates a readable stream for the open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `options` | `CreateReadStreamOptions` | `undefined` | Read-stream configuration. |

#### <a id="FileHandle.createWriteStream"></a>FileHandle.createWriteStream

Creates a writable stream for the open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `options` | `CreateWriteStreamOptions` | `undefined` | Write-stream configuration. |

#### <a id="FileHandle.datasync"></a>FileHandle.datasync

Synchronizes file data to storage.

#### <a id="FileHandle.sync"></a>FileHandle.sync

Synchronizes file data and metadata to storage.

#### <a id="FileHandle.read"></a>FileHandle.read

Reads bytes from the open file into a buffer.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `buffer` | `ArrayBufferView` or `ReadOptionsWithBuffer` | Required by overload | Destination buffer or options containing one. |
| `offset` | `number \| null \| ReadOptions` | `null` | Buffer offset or read-options object. |
| `length` | `number \| null` | `null` | Maximum bytes to read. |
| `position` | `ReadPosition \| null` | `null` | File position; null uses the descriptor's current position. |

#### <a id="FileHandle.readFile"></a>FileHandle.readFile

Reads the entire open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `options` | `ObjectEncodingOptions & Abortable \| BufferEncoding \| null` | `undefined` | Encoding and abort settings. |

#### <a id="FileHandle.readableWebStream"></a>FileHandle.readableWebStream

Creates a Web Streams readable stream for the open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `options` | `ReadableWebStreamOptions` | `undefined` | Web-stream configuration. |

#### <a id="FileHandle.readLines"></a>FileHandle.readLines

Creates a line-oriented reader for the open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `options` | `CreateReadStreamOptions` | `undefined` | Read-stream configuration. |

#### <a id="FileHandle.readv"></a>FileHandle.readv

Reads into multiple buffers from the open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `buffers` | `readonly ArrayBufferView[]` | required | Destination buffers. |
| `position` | `number` | `undefined` | Starting file position. |

#### <a id="FileHandle.stat"></a>FileHandle.stat

Returns metadata for the open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `options` | `StatOptions` | `undefined` | Stat output options, including bigint mode. |

#### <a id="FileHandle.truncate"></a>FileHandle.truncate

Changes the open file's length.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `length` | `number` | `undefined` (Node treats as zero) | New file length. |

#### <a id="FileHandle.utimes"></a>FileHandle.utimes

Changes the open file's access and modification times.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `atime` | `TimeLike` | required | New access time. |
| `mtime` | `TimeLike` | required | New modification time. |

#### <a id="FileHandle.write"></a>FileHandle.write

Writes data to the open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `data` | `string \| ArrayBufferView` | required | String or data buffer to write. |
| `offset` | `number \| null \| WriteOptions` | `null` | Buffer offset or write-options object. |
| `length` | `number \| null \| BufferEncoding` | `null` | Byte length or string encoding, depending on overload. |
| `position` | `number \| null` | `null` | File position; null uses the descriptor's current position. |

#### <a id="FileHandle.writeFile"></a>FileHandle.writeFile

Writes data to the open file, replacing its existing contents.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `data` | `string \| Uint8Array` | required | Data to write. |
| `options` | `ObjectEncodingOptions & Abortable \| BufferEncoding \| null` | `undefined` | Encoding and abort settings. |

#### <a id="FileHandle.writev"></a>FileHandle.writev

Writes multiple buffers to the open file.

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `buffers` | `readonly ArrayBufferView[]` | required | Buffers to write. |
| `position` | `number` | `undefined` | Starting file position. |

### <a id="FsError"></a>FsError

Filesystem-specific error type.

| Property / parameter | Type | Default | Description |
| -------------------- | ---- | ------- | ----------- |
| `message` | `string` | required in constructor | Human-readable error message. |
| `asserter` | `Function` | `this.constructor` | Optional stack-trace origin passed to the constructor. |
| `code` | `string \| undefined` | `undefined` | Filesystem error code. |
| `path` | `string \| undefined` | `undefined` | Associated filesystem path. |
