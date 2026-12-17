Filesystem Function Details
===========================

For Node.js wrappers, consult the linked Node API for platform-specific behavior; async and sync wrappers otherwise take the same arguments. Mixed-root names use `Async` or `Sync` suffixes.

Table of contents
-----------------

- [Node.js filesystem wrappers](#nodejs-filesystem-wrappers)
   - [`access`](#access)
   - [`appendFile`](#appendFile)
   - [`chmod`](#chmod)
   - [`fchmod`](#fchmod)
   - [`lchmod`](#lchmod)
   - [`chown`](#chown)
   - [`fchown`](#fchown)
   - [`lchown`](#lchown)
   - [`close`](#close)
   - [`copyFile`](#copyFile)
   - [`cp`](#cp)
   - [`exists`](#exists)
   - [`fdatasync`](#fdatasync)
   - [`fsync`](#fsync)
   - [`fstat`](#fstat)
   - [`lstat`](#lstat)
   - [`stat`](#stat)
   - [`ftruncate`](#ftruncate)
   - [`truncate`](#truncate)
   - [`futimes`](#futimes)
   - [`lutimes`](#lutimes)
   - [`utimes`](#utimes)
   - [`glob`](#glob)
   - [`link`](#link)
   - [`mkdir`](#mkdir)
   - [`mkdtemp`](#mkdtemp)
   - [`mkdtempDisposable`](#mkdtempDisposable)
   - [`open`](#open)
   - [`openAsBlob`](#openAsBlob)
   - [`read`](#read)
   - [`readv`](#readv)
   - [`readFile`](#readFile)
   - [`readdir`](#readdir)
   - [`readlink`](#readlink)
   - [`realpath`](#realpath)
   - [`rename`](#rename)
   - [`rm`](#rm)
   - [`rmdir`](#rmdir)
   - [`statfs`](#statfs)
   - [`symlink`](#symlink)
   - [`unlink`](#unlink)
   - [`write`](#write)
   - [`writev`](#writev)
   - [`writeFile`](#writeFile)
- [Higher-level helpers](#higher-level-helpers)
   - [`copy`](#copy)
      - [`CopyFilter`](#CopyFilter)
      - [`CopyItem`](#CopyItem)
      - [`CopyOptions`](#CopyOptions)
   - [`createFile`](#createFile)
   - [`ensureFile`](#ensureFile)
   - [`createLink`](#createLink)
   - [`ensureLink`](#ensureLink)
   - [`createSymlink`](#createSymlink)
   - [`ensureSymlink`](#ensureSymlink)
   - [`emptyDir`](#emptyDir)
   - [`emptydir`](#emptydir)
   - [`ensureDir`](#ensureDir)
   - [`mkdirp`](#mkdirp)
   - [`mkdirs`](#mkdirs)
   - [`isDir`](#isDir)
   - [`isEmptyDir`](#isEmptyDir)
   - [`isEmptyFile`](#isEmptyFile)
   - [`isExisting`](#isExisting)
   - [`isFile`](#isFile)
   - [`isLink`](#isLink)
   - [`isNonEmptyDir`](#isNonEmptyDir)
   - [`isNonEmptyFile`](#isNonEmptyFile)
   - [`isSymlink`](#isSymlink)
   - [`makeTempDir`](#makeTempDir)
      - [`MakeTempDirOptions`](#MakeTempDirOptions)
   - [`makeTempFile`](#makeTempFile)
      - [`MakeTempFileOptions`](#MakeTempFileOptions)
   - [`move`](#move)
      - [`MoveOptions`](#MoveOptions)
   - [`openAsHandle`](#openAsHandle)
   - [`openDir`](#openDir)
      - [`OpenDirOptions`](#OpenDirOptions)
   - [`opendir`](#opendir)
   - [`outputFile`](#outputFile)
      - [`WriteFileArgsWithoutFile`](#WriteFileArgsWithoutFile)
   - [`outputJson`](#outputJson)
   - [`outputJSON`](#outputJSON)
   - [`outputTempFile`](#outputTempFile)
   - [`pathExists`](#pathExists)
   - [`readJson`](#readJson)
   - [`readJSON`](#readJSON)
   - [`remove`](#remove)
   - [`touch`](#touch)
   - [`walk`](#walk)
      - [`Globber`](#Globber)
      - [`WalkFilter`](#WalkFilter)
      - [`WalkItem`](#WalkItem)
      - [`WalkOptions`](#WalkOptions)
      - [`WalkSorter`](#WalkSorter)
   - [`writeJson`](#writeJson)
   - [`writeJSON`](#writeJSON)
- [Streams and other helpers](#streams-and-other-helpers)
   - [`createReadStream`](#createReadStream)
      - [`ReadStreamOptions`](#ReadStreamOptions)
   - [`createWriteStream`](#createWriteStream)
      - [`WriteStreamOptions`](#WriteStreamOptions)
   - [`stringifyJson`](#stringifyJson)
      - [`StringifyJsonOptions`](#StringifyJsonOptions)
   - [`stringifyJSON`](#stringifyJSON)
   - [`stripBom`](#stripBom)
   - [`stripBOM`](#stripBOM)
   - [`isFsError`](#isFsError)
- [Glob namespace aliases](#glob-namespace-aliases)
   - [`gb`](#gb)
   - [`globber`](#globber)
      - [`micro`](#micro)
      - [`mini`](#mini)
      - [`pico`](#pico)

Node.js filesystem wrappers
---------------------------

### <a id="access"></a>access

Check a path's accessibility and permissions.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesaccesspath-mode)

| Parameter | Type                                      | Default  | Description                          |
| --------- | ----------------------------------------- | -------- | ------------------------------------ |
| `path`    | `PathLike`                                | required | Path to check.                       |
| `mode`    | `number` (`F_OK`, `R_OK`, `W_OK`, `X_OK`) | `F_OK`   | Accessibility and permission checks. |

### <a id="appendFile"></a>appendFile

Append data to a file, creating it if the underlying operation permits.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesappendfilepath-data-options)

| Parameter | Type                                                  | Default     | Description                                      |
| --------- | ----------------------------------------------------- | ----------- | ------------------------------------------------ |
| `path`    | `PathLike \| FileHandle`                              | required    | File to append to.                               |
| `data`    | `string \| Uint8Array`                                | required    | Content to append.                               |
| `options` | `ObjectEncodingOptions & Abortable \| BufferEncoding` | `undefined` | Encoding, flag, mode, and optional abort signal. |

### <a id="chmod"></a>chmod

Change permissions on a path, file descriptor, or link.

[Node.js reference](https://nodejs.org/api/fs.html#fspromiseschmodpath-mode)

| Parameter | Type       | Default  | Description                    |
| --------- | ---------- | -------- | ------------------------------ |
| `path`    | `PathLike` | required | Path whose permissions change. |
| `mode`    | `Mode`     | required | New permission mode.           |

### <a id="fchmod"></a>fchmod

Change permissions on a path, file descriptor, or link.

[Node.js reference](https://nodejs.org/api/fs.html#fsfchmodfd-mode-callback)

| Parameter | Type     | Default  | Description           |
| --------- | -------- | -------- | --------------------- |
| `fd`      | `number` | required | Open file descriptor. |
| `mode`    | `Mode`   | required | New permission mode.  |

### <a id="lchmod"></a>lchmod

Change permissions on a path, file descriptor, or link.

[Node.js reference](https://nodejs.org/api/fs.html#fspromiseslchmodpath-mode)

| Parameter | Type       | Default  | Description          |
| --------- | ---------- | -------- | -------------------- |
| `path`    | `PathLike` | required | Symbolic-link path.  |
| `mode`    | `Mode`     | required | New permission mode. |

### <a id="chown"></a>chown

Change ownership on a path, file descriptor, or link.

[Node.js reference](https://nodejs.org/api/fs.html#fspromiseschownpath-uid-gid)

| Parameter | Type       | Default  | Description               |
| --------- | ---------- | -------- | ------------------------- |
| `path`    | `PathLike` | required | Path whose owner changes. |
| `uid`     | `number`   | required | New user ID.              |
| `gid`     | `number`   | required | New group ID.             |

### <a id="fchown"></a>fchown

Change ownership on a path, file descriptor, or link.

[Node.js reference](https://nodejs.org/api/fs.html#fsfchownfd-uid-gid-callback)

| Parameter | Type     | Default  | Description           |
| --------- | -------- | -------- | --------------------- |
| `fd`      | `number` | required | Open file descriptor. |
| `uid`     | `number` | required | New user ID.          |
| `gid`     | `number` | required | New group ID.         |

### <a id="lchown"></a>lchown

Change ownership on a path, file descriptor, or link.

[Node.js reference](https://nodejs.org/api/fs.html#fspromiseslchownpath-uid-gid)

| Parameter | Type       | Default  | Description         |
| --------- | ---------- | -------- | ------------------- |
| `path`    | `PathLike` | required | Symbolic-link path. |
| `uid`     | `number`   | required | New user ID.        |
| `gid`     | `number`   | required | New group ID.       |

### <a id="close"></a>close

Close a file descriptor.

[Node.js reference](https://nodejs.org/api/fs.html#fsclosefd-callback)

| Parameter | Type     | Default  | Description               |
| --------- | -------- | -------- | ------------------------- |
| `fd`      | `number` | required | File descriptor to close. |

### <a id="copyFile"></a>copyFile

Copy a file to a destination.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisescopyfilesrc-dest-mode)

| Parameter     | Type       | Default  | Description       |
| ------------- | ---------- | -------- | ----------------- |
| `source`      | `PathLike` | required | Source file.      |
| `destination` | `PathLike` | required | Destination file. |
| `mode`        | `number`   | `0`      | Copy flags.       |

### <a id="cp"></a>cp

Copy files and directories recursively according to the supplied options.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisescpsrc-dest-options)

| Parameter     | Type                      | Default  | Description                                             |
| ------------- | ------------------------- | -------- | ------------------------------------------------------- |
| `source`      | `string \| URL`           | required | Source path.                                            |
| `destination` | `string \| URL`           | required | Destination path.                                       |
| `options`     | `fs.promises.CopyOptions` | `{}`     | Recursive, filtering, overwrite, and metadata behavior. |

### <a id="exists"></a>exists

Check whether a path exists. Prefer `pathExists` when using the higher-level helper API.

[Node.js reference](https://nodejs.org/api/fs.html#fsexistspath-callback)

| Parameter | Type       | Default  | Description                                             |
| --------- | ---------- | -------- | ------------------------------------------------------- |
| `path`    | `PathLike` | required | Path to check. This wrapper adapts Node's callback API. |

### <a id="fdatasync"></a>fdatasync

Synchronize file data, or file data and metadata, to storage.

[Node.js reference](https://nodejs.org/api/fs.html#fsfdatasyncfd-callback)

| Parameter | Type     | Default  | Description                                   |
| --------- | -------- | -------- | --------------------------------------------- |
| `fd`      | `number` | required | File descriptor whose data should be flushed. |

### <a id="fsync"></a>fsync

Synchronize file data, or file data and metadata, to storage.

[Node.js reference](https://nodejs.org/api/fs.html#fsfsyncfd-callback)

| Parameter | Type     | Default  | Description                                                |
| --------- | -------- | -------- | ---------------------------------------------------------- |
| `fd`      | `number` | required | File descriptor whose data and metadata should be flushed. |

### <a id="fstat"></a>fstat

Get metadata for a file descriptor, a link itself, or a path's target.

[Node.js reference](https://nodejs.org/api/fs.html#fsfstatfd-options-callback)

| Parameter | Type          | Default  | Description                                 |
| --------- | ------------- | -------- | ------------------------------------------- |
| `fd`      | `number`      | required | Open file descriptor to inspect.            |
| `options` | `StatOptions` | `{}`     | Stat output options, including bigint mode. |

### <a id="lstat"></a>lstat

Get metadata for a file descriptor, a link itself, or a path's target.

[Node.js reference](https://nodejs.org/api/fs.html#fspromiseslstatpath-options)

| Parameter | Type          | Default  | Description                                                |
| --------- | ------------- | -------- | ---------------------------------------------------------- |
| `path`    | `PathLike`    | required | Path to inspect without following the final symbolic link. |
| `options` | `StatOptions` | `{}`     | Stat output options, including bigint mode.                |

### <a id="stat"></a>stat

Get metadata for a file descriptor, a link itself, or a path's target.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesstatpath-options)

| Parameter | Type          | Default  | Description                                         |
| --------- | ------------- | -------- | --------------------------------------------------- |
| `path`    | `PathLike`    | required | Path to inspect, following the final symbolic link. |
| `options` | `StatOptions` | `{}`     | Stat output options, including bigint mode.         |

### <a id="ftruncate"></a>ftruncate

Set a file's length using a descriptor or path.

[Node.js reference](https://nodejs.org/api/fs.html#fsftruncatefd-len-callback)

| Parameter | Type     | Default  | Description               |
| --------- | -------- | -------- | ------------------------- |
| `fd`      | `number` | required | Open file descriptor.     |
| `len`     | `number` | `0`      | New file length in bytes. |

### <a id="truncate"></a>truncate

Set a file's length using a descriptor or path.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisestruncatepath-len)

| Parameter | Type       | Default  | Description               |
| --------- | ---------- | -------- | ------------------------- |
| `path`    | `PathLike` | required | File to truncate.         |
| `len`     | `number`   | `0`      | New file length in bytes. |

### <a id="futimes"></a>futimes

Set access and modification times using a descriptor, link, or path.

[Node.js reference](https://nodejs.org/api/fs.html#fsfutimesfd-atime-mtime-callback)

| Parameter | Type       | Default  | Description            |
| --------- | ---------- | -------- | ---------------------- |
| `fd`      | `number`   | required | Open file descriptor.  |
| `atime`   | `TimeLike` | required | New access time.       |
| `mtime`   | `TimeLike` | required | New modification time. |

### <a id="lutimes"></a>lutimes

Set access and modification times using a descriptor, link, or path.

[Node.js reference](https://nodejs.org/api/fs.html#fspromiseslutimespath-atime-mtime)

| Parameter | Type       | Default  | Description            |
| --------- | ---------- | -------- | ---------------------- |
| `path`    | `PathLike` | required | Symbolic-link path.    |
| `atime`   | `TimeLike` | required | New access time.       |
| `mtime`   | `TimeLike` | required | New modification time. |

### <a id="utimes"></a>utimes

Set access and modification times using a descriptor, link, or path.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesutimespath-atime-mtime)

| Parameter | Type       | Default  | Description                   |
| --------- | ---------- | -------- | ----------------------------- |
| `path`    | `PathLike` | required | Path whose timestamps change. |
| `atime`   | `TimeLike` | required | New access time.              |
| `mtime`   | `TimeLike` | required | New modification time.        |

### <a id="glob"></a>glob

Find filesystem paths matching glob patterns.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesglobpattern-options)

| Parameter | Type                 | Default  | Description                                                         |
| --------- | -------------------- | -------- | ------------------------------------------------------------------- |
| `pattern` | `string \| string[]` | required | Glob pattern or patterns.                                           |
| `options` | `GlobOptions`        | `{}`     | Matching, traversal, and result options. Returns an async iterable. |

### <a id="link"></a>link

Create a hard link.

[Node.js reference](https://nodejs.org/api/fs.html#fspromiseslinkexistingpath-newpath)

| Parameter      | Type       | Default  | Description            |
| -------------- | ---------- | -------- | ---------------------- |
| `existingPath` | `PathLike` | required | Existing file to link. |
| `newPath`      | `PathLike` | required | New hard-link path.    |

### <a id="mkdir"></a>mkdir

Create a directory.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesmkdirpath-options)

| Parameter | Type                           | Default  | Description                         |
| --------- | ------------------------------ | -------- | ----------------------------------- |
| `path`    | `PathLike`                     | required | Directory to create.                |
| `options` | `Mode \| MakeDirectoryOptions` | `{}`     | Permissions and recursive behavior. |

### <a id="mkdtemp"></a>mkdtemp

Create a uniquely named temporary directory.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesmkdtempprefix-options)

| Parameter | Type                                      | Default  | Description                                      |
| --------- | ----------------------------------------- | -------- | ------------------------------------------------ |
| `prefix`  | `string`                                  | required | Prefix for the generated directory name.         |
| `options` | `BufferEncoding \| ObjectEncodingOptions` | `{}`     | Output encoding and temporary-directory options. |

### <a id="mkdtempDisposable"></a>mkdtempDisposable

Create a temporary directory with Node.js's disposable-directory interface.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesmkdtempdisposableprefix-options)

| Parameter | Type                                      | Default  | Description                                      |
| --------- | ----------------------------------------- | -------- | ------------------------------------------------ |
| `prefix`  | `string`                                  | required | Prefix for the generated directory name.         |
| `options` | `BufferEncoding \| ObjectEncodingOptions` | `{}`     | Output encoding and temporary-directory options. |

### <a id="open"></a>open

Open a path and return a file descriptor.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesopenpath-flags-mode)

| Parameter | Type               | Default  | Description                                       |
| --------- | ------------------ | -------- | ------------------------------------------------- |
| `path`    | `PathLike`         | required | File path to open.                                |
| `flags`   | `string \| number` | `'r'`    | Open mode.                                        |
| `mode`    | `Mode`             | `0o666`  | Permissions when creating the file, before umask. |

### <a id="openAsBlob"></a>openAsBlob

Open a path as a `Blob` (async API only).

[Node.js reference](https://nodejs.org/api/fs.html#fsopenasblobpath-options)

| Parameter | Type                | Default  | Description                         |
| --------- | ------------------- | -------- | ----------------------------------- |
| `path`    | `PathLike`          | required | File path to expose as a Blob.      |
| `options` | `{ type?: string }` | `{}`     | Optional MIME type. Async API only. |

### <a id="read"></a>read

Read from a descriptor into one or more buffers.

[Node.js reference](https://nodejs.org/api/fs.html#fsreadfd-buffer-offset-length-position-callback)

| Parameter  | Type              | Default          | Description                                                 |
| ---------- | ----------------- | ---------------- | ----------------------------------------------------------- |
| `fd`       | `number`          | required         | Open file descriptor.                                       |
| `buffer`   | `ArrayBufferView` | required         | Buffer to fill.                                             |
| `offset`   | `number \| null`  | `0`              | Buffer offset at which to write read bytes.                 |
| `length`   | `number \| null`  | Remaining buffer | Maximum bytes to read.                                      |
| `position` | `number \| null`  | `null`           | File position; null uses the descriptor's current position. |

### <a id="readv"></a>readv

Read from a descriptor into one or more buffers.

[Node.js reference](https://nodejs.org/api/fs.html#fsreadvfd-buffers-position-callback)

| Parameter  | Type                | Default  | Description                                                 |
| ---------- | ------------------- | -------- | ----------------------------------------------------------- |
| `fd`       | `number`            | required | Open file descriptor.                                       |
| `buffers`  | `ArrayBufferView[]` | required | Destination buffers.                                        |
| `position` | `number \| null`    | `null`   | File position; null uses the descriptor's current position. |

### <a id="readFile"></a>readFile

Read an entire file.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesreadfilepath-options)

| Parameter | Type                                                  | Default  | Description                                |
| --------- | ----------------------------------------------------- | -------- | ------------------------------------------ |
| `path`    | `PathLike \| FileHandle`                              | required | File or open handle to read.               |
| `options` | `ObjectEncodingOptions & Abortable \| BufferEncoding` | `{}`     | Encoding, flag, and optional abort signal. |

### <a id="readdir"></a>readdir

Read the entries in a directory.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesreaddirpath-options)

| Parameter | Type                                                  | Default  | Description                                            |
| --------- | ----------------------------------------------------- | -------- | ------------------------------------------------------ |
| `path`    | `PathLike`                                            | required | Directory to read.                                     |
| `options` | `ObjectEncodingOptions & { withFileTypes?: boolean }` | `{}`     | Entry encoding and whether to return `Dirent` objects. |

### <a id="readlink"></a>readlink

Read a symbolic link's target.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesreadlinkpath-options)

| Parameter | Type                                                          | Default  | Description               |
| --------- | ------------------------------------------------------------- | -------- | ------------------------- |
| `path`    | `PathLike`                                                    | required | Symbolic link to inspect. |
| `options` | `BufferEncoding \| { encoding?: BufferEncoding \| 'buffer' }` | UTF-8    | Output encoding.          |

### <a id="realpath"></a>realpath

Resolve a path to its canonical absolute path.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesrealpathpath-options)

| Parameter | Type                                                          | Default  | Description      |
| --------- | ------------------------------------------------------------- | -------- | ---------------- |
| `path`    | `PathLike`                                                    | required | Path to resolve. |
| `options` | `BufferEncoding \| { encoding?: BufferEncoding \| 'buffer' }` | UTF-8    | Output encoding. |

### <a id="rename"></a>rename

Rename or move a path.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesrenameoldpath-newpath)

| Parameter | Type       | Default  | Description   |
| --------- | ---------- | -------- | ------------- |
| `oldPath` | `PathLike` | required | Current path. |
| `newPath` | `PathLike` | required | New path.     |

### <a id="rm"></a>rm

Remove a path, optionally recursively.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesrmpath-options)

| Parameter | Type        | Default  | Description                           |
| --------- | ----------- | -------- | ------------------------------------- |
| `path`    | `PathLike`  | required | Path to remove.                       |
| `options` | `RmOptions` | `{}`     | Recursive, force, and retry behavior. |

### <a id="rmdir"></a>rmdir

Remove a directory.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesrmdirpath-options)

| Parameter | Type           | Default  | Description                |
| --------- | -------------- | -------- | -------------------------- |
| `path`    | `PathLike`     | required | Directory to remove.       |
| `options` | `RmDirOptions` | `{}`     | Recursive removal options. |

### <a id="statfs"></a>statfs

Get filesystem statistics for a path.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesstatfspath-options)

| Parameter | Type            | Default  | Description                                 |
| --------- | --------------- | -------- | ------------------------------------------- |
| `path`    | `PathLike`      | required | Filesystem location to inspect.             |
| `options` | `StatFsOptions` | `{}`     | Stat output options, including bigint mode. |

### <a id="symlink"></a>symlink

Create a symbolic link.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisessymlinktarget-path-type)

| Parameter | Type                            | Default     | Description                                    |
| --------- | ------------------------------- | ----------- | ---------------------------------------------- |
| `target`  | `PathLike`                      | required    | Link destination target.                       |
| `path`    | `PathLike`                      | required    | Path at which to create the symbolic link.     |
| `type`    | `'dir' \| 'file' \| 'junction'` | `undefined` | Link type hint; primarily relevant on Windows. |

### <a id="unlink"></a>unlink

Remove a file or symbolic link.

[Node.js reference](https://nodejs.org/api/fs.html#fspromisesunlinkpath)

| Parameter | Type       | Default  | Description                      |
| --------- | ---------- | -------- | -------------------------------- |
| `path`    | `PathLike` | required | File or symbolic link to remove. |

### <a id="write"></a>write

Write one or more buffers to a descriptor.

[Node.js reference](https://nodejs.org/api/fs.html#fswritefd-buffer-offset-length-position-callback)

| Parameter  | Type                               | Default        | Description                                                   |
| ---------- | ---------------------------------- | -------------- | ------------------------------------------------------------- |
| `fd`       | `number`                           | required       | Open file descriptor.                                         |
| `buffer`   | `ArrayBufferView \| string`        | required       | Data to write.                                                |
| `offset`   | `number \| null`                   | `0`            | Buffer offset or string file position, depending on overload. |
| `length`   | `number \| null \| BufferEncoding` | Remaining data | Byte length or string encoding, depending on overload.        |
| `position` | `number \| null`                   | `null`         | File position; null uses the descriptor's current position.   |

### <a id="writev"></a>writev

Write one or more buffers to a descriptor.

[Node.js reference](https://nodejs.org/api/fs.html#fswritevfd-buffers-position-callback)

| Parameter  | Type                | Default  | Description                                                 |
| ---------- | ------------------- | -------- | ----------------------------------------------------------- |
| `fd`       | `number`            | required | Open file descriptor.                                       |
| `buffers`  | `ArrayBufferView[]` | required | Buffers to write.                                           |
| `position` | `number \| null`    | `null`   | File position; null uses the descriptor's current position. |

### <a id="writeFile"></a>writeFile

Write data to a file.

[Node.js reference](https://nodejs.org/api/fs.html#fspromiseswritefilefile-data-options)

| Parameter | Type                                                                                                                                          | Default     | Description                                                     |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | --------------------------------------------------------------- |
| `path`    | `PathLike \| FileHandle`                                                                                                                      | required    | Destination file or open handle.                                |
| `data`    | `string \| NodeJS.ArrayBufferView \| Iterable<string \| NodeJS.ArrayBufferView> \| AsyncIterable<string \| NodeJS.ArrayBufferView> \| Stream` | required    | Content or stream to write.                                     |
| `options` | `(ObjectEncodingOptions & { mode?: number \| string; flag?: OpenMode; flush?: boolean } & Abortable) \| BufferEncoding \| null`               | `undefined` | Encoding, file mode and flag, optional flush, and abort signal. |

Higher-level helpers
--------------------

### <a id="copy"></a>copy

Copies a file or directory recursively, with optional glob and callback filters for selecting source paths.

| Parameter     | Type          | Default  | Description                                                             |
| ------------- | ------------- | -------- | ----------------------------------------------------------------------- |
| `source`      | `string`      | required | Source path.                                                            |
| `destination` | `string`      | required | Destination path.                                                       |
| `options`     | `CopyOptions` | `{}`     | Copy behavior; use the sync or async type for the matching entry point. |

#### <a id="CopyFilter"></a>CopyFilter

Callback used to decide whether each source item is copied. The async entry point accepts a promise-returning callback; the sync entry point requires a boolean return. When `glob` is set, the path must match the glob before this callback is evaluated.

```typescript
type CopyFilter = (source: CopyItem, destination: CopyItem) => MaybePromise<boolean>
```

| Parameter / return | Type       | Default  | Description                                                                       |
| ------------------ | ---------- | -------- | --------------------------------------------------------------------------------- |
| `source`           | `CopyItem` | required | Source path and its stats.                                                        |
| `destination`      | `CopyItem` | required | Destination path and stats; stats are `null` when the destination does not exist. |
| return value       | `boolean`  | n/a      | Return `true` to copy the item or `false` to skip it.                             |

#### <a id="CopyItem"></a>CopyItem

Path and stats passed to a copy filter.

| Parameter / property | Type                  | Default | Description                                                          |
| -------------------- | --------------------- | ------- | -------------------------------------------------------------------- |
| `path`               | `string`              | n/a     | Filesystem path for this item.                                       |
| `stats`              | `BigIntStats \| null` | n/a     | Node.js bigint stats, or `null` when the destination does not exist. |

#### <a id="CopyOptions"></a>CopyOptions

Options for recursive copy behavior.

| Property / type parameter | Type                            | Default     | Description                                                                       |
| ------------------------- | ------------------------------- | ----------- | --------------------------------------------------------------------------------- |
| `errorOnExist`            | `boolean`                       | `false`     | Return an error if the destination already exists and `overwrite` is `false`.     |
| `filter`                  | `CopyFilter`                    | `undefined` | Further include or skip source items after the optional glob check.               |
| `glob`                    | `string \| string[] \| Globber` | `undefined` | Include only source paths matching one or more glob patterns or a path predicate. |
| `overwrite`               | `boolean`                       | `true`      | Replace an existing destination.                                                  |
| `preserveSymlinks`        | `boolean`                       | `true`      | Copy symbolic links as links instead of copying their targets.                    |
| `preserveTimestamps`      | `boolean`                       | `false`     | Preserve source timestamps on copied files.                                       |

### <a id="createFile"></a>createFile

Create a file and ensure its parent directory exists; `ensureFile` leaves an existing file in place.

| Parameter | Type     | Default  | Description                                                   |
| --------- | -------- | -------- | ------------------------------------------------------------- |
| `file`    | `string` | required | File path.                                                    |
| `output`  | `string` | `''`     | UTF-8 content written only when the file needs to be created. |

### <a id="ensureFile"></a>ensureFile

Create a file and ensure its parent directory exists; `ensureFile` leaves an existing file in place.

Alias of [`createFile`](#createFile); accepts the same parameters.

### <a id="createLink"></a>createLink

Create a hard link; `ensureLink` leaves an existing destination in place.

| Parameter | Type     | Default  | Description         |
| --------- | -------- | -------- | ------------------- |
| `source`  | `string` | required | Existing file.      |
| `target`  | `string` | required | New hard-link path. |

### <a id="ensureLink"></a>ensureLink

Create a hard link; `ensureLink` leaves an existing destination in place.

Alias of [`createLink`](#createLink); accepts the same parameters.

### <a id="createSymlink"></a>createSymlink

Create a symbolic link; `ensureSymlink` leaves an existing destination in place.

| Parameter           | Type                            | Default     | Description                 |
| ------------------- | ------------------------------- | ----------- | --------------------------- |
| `source`            | `string`                        | required    | Link target.                |
| `target`            | `string`                        | required    | New symbolic-link path.     |
| `options.overwrite` | `boolean`                       | `false`     | Replace an existing target. |
| `options.type`      | `'dir' \| 'file' \| 'junction'` | `undefined` | Node.js link type hint.     |

### <a id="ensureSymlink"></a>ensureSymlink

Create a symbolic link; `ensureSymlink` leaves an existing destination in place.

Alias of [`createSymlink`](#createSymlink); accepts the same parameters.

### <a id="emptyDir"></a>emptyDir

Remove the contents of a directory while keeping the directory itself.

| Parameter | Type     | Default  | Description                                              |
| --------- | -------- | -------- | -------------------------------------------------------- |
| `dir`     | `string` | required | Directory to empty while retaining the directory itself. |

### <a id="emptydir"></a>emptydir

Remove the contents of a directory while keeping the directory itself.

Alias of [`emptyDir`](#emptyDir); accepts the same parameters.

### <a id="ensureDir"></a>ensureDir

Create a directory and any missing parent directories.

| Parameter | Type                                   | Default     | Description                                     |
| --------- | -------------------------------------- | ----------- | ----------------------------------------------- |
| `dir`     | `PathLike`                             | required    | Directory to create with missing parents.       |
| `options` | `Mode \| MakeDirectoryOptions \| null` | `undefined` | Directory permissions or Node.js mkdir options. |

### <a id="mkdirp"></a>mkdirp

Create a directory and any missing parent directories.

Alias of [`ensureDir`](#ensureDir); accepts the same parameters.

### <a id="mkdirs"></a>mkdirs

Create a directory and any missing parent directories.

Alias of [`ensureDir`](#ensureDir); accepts the same parameters.

### <a id="isDir"></a>isDir

Check whether a path is a directory, regular file, link, or symbolic link.

| Parameter | Type       | Default  | Description                                              |
| --------- | ---------- | -------- | -------------------------------------------------------- |
| `path`    | `PathLike` | required | Path to test as a directory. Returns a boolean directly. |

### <a id="isEmptyDir"></a>isEmptyDir

Check whether a directory has no entries or at least one entry.

| Parameter | Type       | Default  | Description                                                   |
| --------- | ---------- | -------- | ------------------------------------------------------------- |
| `path`    | `PathLike` | required | Directory to test for no entries. Returns a boolean directly. |

### <a id="isEmptyFile"></a>isEmptyFile

Check whether a file has zero bytes or at least one byte.

| Parameter | Type       | Default  | Description                                               |
| --------- | ---------- | -------- | --------------------------------------------------------- |
| `path`    | `PathLike` | required | File to test for zero length. Returns a boolean directly. |

### <a id="isExisting"></a>isExisting

Check whether a path exists without treating a missing path as an exceptional result. `isExisting` returns a boolean directly; `pathExists` returns a successful result containing a boolean.

| Parameter                  | Type       | Default  | Description                                                 |
| -------------------------- | ---------- | -------- | ----------------------------------------------------------- |
| `path`                     | `PathLike` | required | Path to test for accessibility. Returns a boolean directly. |
| `options.preserveSymlinks` | `boolean`  | `false`  | Check the symbolic link itself rather than its target.      |

### <a id="isFile"></a>isFile

Check whether a path is a directory, regular file, link, or symbolic link.

| Parameter | Type       | Default  | Description                                                 |
| --------- | ---------- | -------- | ----------------------------------------------------------- |
| `path`    | `PathLike` | required | Path to test as a regular file. Returns a boolean directly. |

### <a id="isLink"></a>isLink

Check whether a path is a directory, regular file, link, or symbolic link.

| Parameter | Type       | Default  | Description                                         |
| --------- | ---------- | -------- | --------------------------------------------------- |
| `path`    | `PathLike` | required | Path to test as a link. Returns a boolean directly. |

### <a id="isNonEmptyDir"></a>isNonEmptyDir

Check whether a directory has no entries or at least one entry.

| Parameter | Type       | Default  | Description                                                            |
| --------- | ---------- | -------- | ---------------------------------------------------------------------- |
| `path`    | `PathLike` | required | Directory to test for one or more entries. Returns a boolean directly. |

### <a id="isNonEmptyFile"></a>isNonEmptyFile

Check whether a file has zero bytes or at least one byte.

| Parameter | Type       | Default  | Description                                                   |
| --------- | ---------- | -------- | ------------------------------------------------------------- |
| `path`    | `PathLike` | required | File to test for non-zero length. Returns a boolean directly. |

### <a id="isSymlink"></a>isSymlink

Check whether a path is a directory, regular file, link, or symbolic link.

| Parameter | Type       | Default  | Description                                                  |
| --------- | ---------- | -------- | ------------------------------------------------------------ |
| `path`    | `PathLike` | required | Path to test as a symbolic link. Returns a boolean directly. |

### <a id="makeTempDir"></a>makeTempDir

Creates a temporary directory and can return a cleanup callback when deferred cleanup is requested.

| Parameter | Type                 | Default | Description                                                                     |
| --------- | -------------------- | ------- | ------------------------------------------------------------------------------- |
| `options` | `MakeTempDirOptions` | `{}`    | Temporary directory options. `defer: true` returns a path and cleanup callback. |

#### <a id="MakeTempDirOptions"></a>MakeTempDirOptions

Controls the location, naming, and cleanup behavior of `makeTempDir`.

| Property | Type      | Default                    | Description                                         |
| -------- | --------- | -------------------------- | --------------------------------------------------- |
| `defer`  | `boolean` | `false`                    | Return `{ path, remove }` instead of a path string. |
| `prefix` | `string`  | `''`                       | Prefix for the generated directory name.            |
| `parent` | `string`  | `''`                       | Safe child directory beneath the temporary root.    |
| `root`   | `string`  | System temporary directory | Absolute root directory to use.                     |

### <a id="makeTempFile"></a>makeTempFile

Generates a unique temporary file path; it does not write file content.

| Parameter | Type                                          | Default | Description                                                                                                   |
| --------- | --------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------- |
| `options` | [`MakeTempFileOptions`](#MakeTempFileOptions) | `{}`    | Generates a unique file path; does not write file content. `defer: true` returns a path and cleanup callback. |

#### <a id="MakeTempFileOptions"></a>MakeTempFileOptions

Controls the location, naming, and cleanup behavior of `makeTempFile`.

| Property    | Type      | Default                    | Description                                                                    |
| ----------- | --------- | -------------------------- | ------------------------------------------------------------------------------ |
| `defer`     | `boolean` | `false`                    | Return `{ path, remove }` instead of a path string.                            |
| `extension` | `string`  | `undefined`                | Extension for an automatically generated name; cannot be combined with `name`. |
| `name`      | `string`  | Generated name             | Explicit name; cannot be combined with `extension`.                            |
| `parent`    | `string`  | `''`                       | Safe child directory beneath the temporary root.                               |
| `root`      | `string`  | System temporary directory | Absolute root directory to use.                                                |

### <a id="move"></a>move

Moves a file or directory by renaming it when possible and falling back to copy-and-remove across devices.

| Parameter     | Type          | Default  | Description   |
| ------------- | ------------- | -------- | ------------- |
| `source`      | `string`      | required | Path to move. |
| `destination` | `string`      | required | New path.     |
| `options`     | `MoveOptions` | `{}`     | Move behavior |

#### <a id="MoveOptions"></a>MoveOptions

Controls destination replacement and symbolic-link handling for `move`.

| Property           | Type      | Default | Description                                        |
| ------------------ | --------- | ------- | -------------------------------------------------- |
| `overwrite`        | `boolean` | `false` | Replace an existing destination; otherwise, return an error when it already exists. |
| `preserveSymlinks` | `boolean` | `true`  | Use link metadata rather than following a source symbolic link during checks and cross-device copying. |

### <a id="openAsHandle"></a>openAsHandle

Open a path and return the library's `FileHandle` wrapper (async API only).

| Parameter | Type               | Default  | Description                        |
| --------- | ------------------ | -------- | ---------------------------------- |
| `path`    | `PathLike`         | required | File path. Async API only.         |
| `flags`   | `string \| number` | `'r'`    | File open flags.                   |
| `mode`    | `Mode`             | `0o666`  | Creation permissions before umask. |

### <a id="openDir"></a>openDir

Open a directory and return a directory handle.

| Parameter | Type             | Default  | Description                        |
| --------- | ---------------- | -------- | ---------------------------------- |
| `path`    | `PathLike`       | required | Directory to open.                 |
| `options` | `OpenDirOptions` | `{}`     | Node.js directory-opening options. |

#### <a id="OpenDirOptions"></a>OpenDirOptions

Configures the encoding, buffering, and recursion behavior of `openDir`.

| Property     | Type             | Default  | Description                                        |
| ------------ | ---------------- | -------- | -------------------------------------------------- |
| `encoding`   | `BufferEncoding` | `'utf8'` | Encoding used for directory-entry names.           |
| `bufferSize` | `number`         | `32`     | Number of entries buffered internally.             |
| `recursive`  | `boolean`        | `false`  | Return entries from nested subdirectories as well. |

### <a id="opendir"></a>opendir

Open a directory and return a directory handle.

Alias of [`openDir`](#openDir); accepts the same parameters.

### <a id="outputFile"></a>outputFile

Write data to a file, creating parent directories as needed.

| Parameter | Type                       | Default  | Description                                                                     |
| --------- | -------------------------- | -------- | ------------------------------------------------------------------------------- |
| `file`    | `string`                   | required | Destination file path.                                                          |
| `...args` | `WriteFileArgsWithoutFile` | `[]`     | Data and write options accepted by `writeFile`. Parent directories are created. |

#### <a id="WriteFileArgsWithoutFile"></a>WriteFileArgsWithoutFile

Rest arguments derived from the `writeFile` signature after removing its file parameter.

| Element   | Type                                                                                                                                          | Default     | Description                                                     |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | --------------------------------------------------------------- |
| `data`    | `string \| NodeJS.ArrayBufferView \| Iterable<string \| NodeJS.ArrayBufferView> \| AsyncIterable<string \| NodeJS.ArrayBufferView> \| Stream` | required    | Data passed to `writeFile`.                                     |
| `options` | `(ObjectEncodingOptions & { mode?: number \| string; flag?: OpenMode; flush?: boolean } & Abortable) \| BufferEncoding \| null`               | `undefined` | Encoding, file mode and flag, optional flush, and abort signal. |

### <a id="outputJson"></a>outputJson

Serialize and write JSON, creating parent directories as needed.

| Parameter | Type                                      | Default     | Description                                  |
| --------- | ----------------------------------------- | ----------- | -------------------------------------------- |
| `file`    | `string`                                  | required    | Destination file path.                       |
| `value`   | `any`                                     | required    | Value to serialize as JSON.                  |
| `options` | `WriteFileOptions & StringifyJsonOptions` | `undefined` | File-writing and JSON serialization options. |

### <a id="outputJSON"></a>outputJSON

Serialize and write JSON, creating parent directories as needed.

Alias of [`outputJson`](#outputJson); accepts the same parameters.

### <a id="outputTempFile"></a>outputTempFile

Write data to a uniquely named temporary file.

| Parameter | Type                                                              | Default     | Description                              |
| --------- | ----------------------------------------------------------------- | ----------- | ---------------------------------------- |
| `data`    | `string \| ArrayBufferView`                                       | required    | Content to write.                        |
| `options` | `WriteFileOptions & MakeTempFileOptions``](#MakeTempFileOptions)` | `undefined` | File-writing and temporary-path options. |

### <a id="pathExists"></a>pathExists

Check whether a path exists without treating a missing path as an exceptional result. `isExisting` returns a boolean directly; `pathExists` returns a successful result containing a boolean.

| Parameter                  | Type       | Default  | Description                                                                 |
| -------------------------- | ---------- | -------- | --------------------------------------------------------------------------- |
| `path`                     | `PathLike` | required | Path to test. Missing paths produce a successful result containing `false`. |
| `options.preserveSymlinks` | `boolean`  | `false`  | Check the symbolic link itself rather than its target.                      |

### <a id="readJson"></a>readJson

Read and parse a JSON file.

| Parameter | Type                                      | Default  | Description                                |
| --------- | ----------------------------------------- | -------- | ------------------------------------------ |
| `file`    | `PathLike`                                | required | JSON file to read.                         |
| `options` | `ReadFileOptions & { reviver?: Reviver }` | `{}`     | Read options plus the JSON parser reviver. |

### <a id="readJSON"></a>readJSON

Read and parse a JSON file.

Alias of [`readJson`](#readJson); accepts the same parameters.

### <a id="remove"></a>remove

Remove a file, symbolic link, or directory recursively.

| Parameter | Type       | Default  | Description                                     |
| --------- | ---------- | -------- | ----------------------------------------------- |
| `path`    | `PathLike` | required | File, link, or directory to remove recursively. |

### <a id="touch"></a>touch

Create a file if needed and update its timestamps.

| Parameter | Type     | Default  | Description                                          |
| --------- | -------- | -------- | ---------------------------------------------------- |
| `file`    | `string` | required | File to create if missing and update timestamps for. |

### <a id="walk"></a>walk

Traverses a directory tree and returns matching paths or entry details as a generator or collected array.

| Parameter | Type          | Default  | Description                                                                  |
| --------- | ------------- | -------- | ---------------------------------------------------------------------------- |
| `dir`     | `PathLike`    | required | Directory to traverse.                                                       |
| `options` | `WalkOptions` | `{}`     | Traversal behavior; use the matching type for the sync or async entry point. |

#### <a id="Globber"></a>Globber

Predicate used by `walk` to decide whether a path matches.

| Parameter / return | Type      | Default  | Description                  |
| ------------------ | --------- | -------- | ---------------------------- |
| `path`             | `string`  | required | Path passed to the matcher.  |
| return value       | `boolean` | n/a      | True means the path matches. |

#### <a id="WalkFilter"></a>WalkFilter

Callback used by `walk` to include entries. The async entry point accepts a promise-returning callback; the sync entry point requires a boolean.

```typescript
type WalkFilter = (item: WalkItem, index: number) => boolean | Promise<boolean>;
```

| Parameter / return | Type                          | Default  | Description                                                   |
| ------------------ | ----------------------------- | -------- | ------------------------------------------------------------- |
| `item`             | `WalkItem`                    | required | Entry being considered.                                       |
| `index`            | `number`                      | required | Number of results already included.                           |
| return value       | `boolean \| Promise<boolean>` | required | Return `true` to include the entry, or `false` to exclude it. |

#### <a id="WalkItem"></a>WalkItem

A filesystem entry yielded by `walk` when object output is requested.

| Property | Type          | Default | Description                         |
| -------- | ------------- | ------- | ----------------------------------- |
| `path`   | `string`      | n/a     | Path for the yielded entry.         |
| `stats`  | `BigIntStats` | n/a     | Node.js bigint stats for the entry. |

#### <a id="WalkOptions"></a>WalkOptions

Controls filtering, path format, collection, and traversal limits for `walk`.

| Property / type parameter | Type                            | Default                                | Description                                                                                                     |
| ------------------------- | ------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `absolute`                | `boolean`                       | `false`                                | Return absolute paths instead of root-relative paths.                                                           |
| `asPaths`                 | `boolean`                       | `false`                                | Return strings instead of `WalkItem` objects.                                                                   |
| `emptyIfDirMissing`       | `boolean`                       | `false`                                | Return an empty result if the root directory is missing.                                                        |
| `collect`                 | `boolean`                       | `false`                                | Collect entries into an array instead of returning a generator.                                                 |
| `filter`                  | `WalkFilter`                    | `undefined`                            | Return `true` to include an item; returning `false` also skips its descendants unless `traverseAll` is enabled. |
| `followSymlinks`          | `boolean`                       | `true`                                 | Follow symbolic links while traversing.                                                                         |
| `glob`                    | `string \| string[] \| Globber` | `undefined`                            | Include paths matching the pattern or predicate.                                                                |
| `markDirectories`         | `boolean`                       | `false`                                | Append a trailing separator to directory paths.                                                                 |
| `maxDepth`                | `number`                        | `Infinity` (`-1` also means unlimited) | Maximum traversal depth.                                                                                        |
| `maxResults`              | `number`                        | `Infinity` (`-1` also means unlimited) | Stop after this many results.                                                                                   |
| `onlyDirectories`         | `boolean`                       | `false`                                | Include only directories.                                                                                       |
| `onlyFiles`               | `boolean`                       | `false`                                | Include only files.                                                                                             |
| `preserveSymlinks`        | `boolean`                       | `false`                                | Get stats for a symbolic link itself rather than its target.                                                    |
| `signal`                  | `AbortSignal`                   | `undefined`                            | Stop traversal when aborted.                                                                                    |
| `sorter`                  | `WalkSorter`                    | `undefined`                            | Compare entry paths to sort items within each directory.                                                        |
| `traverseAll`             | `boolean`                       | `false`                                | Descend into excluded directories to find matching descendants.                                                 |

#### <a id="WalkSorter"></a>WalkSorter

Comparator used to order path strings within each directory.

```typescript
type WalkSorter = (a: string, b: string) => number;
```

| Parameter / return | Type     | Default  | Description                                                              |
| ------------------ | -------- | -------- | ------------------------------------------------------------------------ |
| `a`                | `string` | required | First path to compare.                                                   |
| `b`                | `string` | required | Second path to compare.                                                  |
| return value       | `number` | required | Negative, zero, or positive to order `a` before, equal to, or after `b`. |

### <a id="writeJson"></a>writeJson

Serialize and write JSON to a file.

| Parameter | Type                                      | Default     | Description                                  |
| --------- | ----------------------------------------- | ----------- | -------------------------------------------- |
| `file`    | `PathLike`                                | required    | Destination file path.                       |
| `value`   | `any`                                     | required    | Value to serialize as JSON.                  |
| `options` | `WriteFileOptions & StringifyJsonOptions` | `undefined` | File-writing and JSON serialization options. |

### <a id="writeJSON"></a>writeJSON

Serialize and write JSON to a file.

Alias of [`writeJson`](#writeJson); accepts the same parameters.

Streams and other helpers
-------------------------

### <a id="createReadStream"></a>createReadStream

Create a Node.js readable file stream.

| Parameter | Type                                  | Default     | Description                                             |
| --------- | ------------------------------------- | ----------- | ------------------------------------------------------- |
| `path`    | `PathLike`                            | required    | File to read. Returns a Node.js stream, not a `Result`. |
| `options` | `BufferEncoding \| ReadStreamOptions` | `undefined` | Stream encoding shorthand or read-stream options.       |

#### <a id="ReadStreamOptions"></a>ReadStreamOptions

Node.js read-stream settings accepted by `createReadStream`.

| Property        | Type                                       | Default     | Description                                                      |
| --------------- | ------------------------------------------ | ----------- | ---------------------------------------------------------------- |
| `flags`         | `string`                                   | `'r'`       | File open flags.                                                 |
| `encoding`      | `BufferEncoding \| null`                   | `null`      | Encoding for emitted chunks.                                     |
| `fd`            | `number \| FileHandle`                     | `undefined` | Existing descriptor or file handle.                              |
| `mode`          | `number`                                   | `0o666`     | Permissions when creating a file, before umask.                  |
| `autoClose`     | `boolean`                                  | `true`      | Close the descriptor on stream end or error.                     |
| `emitClose`     | `boolean`                                  | `true`      | Emit `close` after closing.                                      |
| `start`         | `number`                                   | `0`         | First byte offset to read.                                       |
| `signal`        | `AbortSignal \| null`                      | `undefined` | Abort the stream when signaled.                                  |
| `highWaterMark` | `number`                                   | `64 * 1024` | Read-stream buffering threshold in bytes.                        |
| `fs`            | `CreateReadStreamFSImplementation \| null` | `undefined` | Filesystem implementation supplying `open`, `close`, and `read`. |
| `end`           | `number`                                   | End of file | Last byte offset to read, inclusive.                             |

### <a id="createWriteStream"></a>createWriteStream

Create a Node.js writable file stream.

| Parameter | Type                                   | Default     | Description                                              |
| --------- | -------------------------------------- | ----------- | -------------------------------------------------------- |
| `path`    | `PathLike`                             | required    | File to write. Returns a Node.js stream, not a `Result`. |
| `options` | `BufferEncoding \| WriteStreamOptions` | `undefined` | Stream encoding shorthand or write-stream options.       |

#### <a id="WriteStreamOptions"></a>WriteStreamOptions

Node.js write-stream settings accepted by `createWriteStream`.

| Property        | Type                                        | Default     | Description                                                                            |
| --------------- | ------------------------------------------- | ----------- | -------------------------------------------------------------------------------------- |
| `flags`         | `string`                                    | `'w'`       | File open flags.                                                                       |
| `encoding`      | `BufferEncoding \| null`                    | `null`      | Encoding for string data.                                                              |
| `fd`            | `number \| FileHandle`                      | `undefined` | Existing descriptor or file handle.                                                    |
| `mode`          | `number`                                    | `0o666`     | Permissions when creating a file, before umask.                                        |
| `autoClose`     | `boolean`                                   | `true`      | Close the descriptor on stream finish or error.                                        |
| `emitClose`     | `boolean`                                   | `true`      | Emit `close` after closing.                                                            |
| `start`         | `number`                                    | `0`         | First byte offset to write.                                                            |
| `signal`        | `AbortSignal \| null`                       | `undefined` | Abort the stream when signaled.                                                        |
| `highWaterMark` | `number`                                    | `16 * 1024` | Write-stream buffering threshold in bytes.                                             |
| `fs`            | `CreateWriteStreamFSImplementation \| null` | `undefined` | Filesystem implementation supplying `open`, `close`, `write`, and optionally `writev`. |
| `flush`         | `boolean`                                   | `false`     | Flush file data before closing.                                                        |

### <a id="stringifyJson"></a>stringifyJson

Serialize a value to JSON using the supplied stringify options.

| Parameter | Type                                            | Default  | Description                       |
| --------- | ----------------------------------------------- | -------- | --------------------------------- |
| `object`  | `any`                                           | required | Value to serialize.               |
| `options` | [`StringifyJsonOptions`](#StringifyJsonOptions) | `{}`     | Formatting and replacer settings. |

#### <a id="StringifyJsonOptions"></a>StringifyJsonOptions

Controls JSON formatting for the JSON serialization helpers.

| Property   | Type                                                    | Default     | Description                                              |
| ---------- | ------------------------------------------------------- | ----------- | -------------------------------------------------------- |
| `EOL`      | `'\n' \| '\r' \| '\r\n'`                                | `'\n'`      | Newline sequence used between serialized lines.          |
| `finalEOL` | `boolean`                                               | `true`      | Append a final newline.                                  |
| `replacer` | JSON replacer function or property-key array, or `null` | `null`      | Select or transform values serialized by JSON.stringify. |
| `spaces`   | `string \| number`                                      | `undefined` | Indentation passed to JSON.stringify.                    |

### <a id="stringifyJSON"></a>stringifyJSON

Serialize a value to JSON using the supplied stringify options.

Alias of [`stringifyJson`](#stringifyJson); accepts the same parameters.

### <a id="stripBom"></a>stripBom

Remove a byte-order mark from the start of a string.

| Parameter | Type               | Default  | Description                                              |
| --------- | ------------------ | -------- | -------------------------------------------------------- |
| `content` | `string \| Buffer` | required | Content from which to remove an initial byte-order mark. |

### <a id="stripBOM"></a>stripBOM

Remove a byte-order mark from the start of a string.

Alias of [`stripBom`](#stripBom); accepts the same parameters.

### <a id="isFsError"></a>isFsError

Identifies whether an error value is an `FsError`.

| Parameter | Type  | Default  | Description                               |
| --------- | ----- | -------- | ----------------------------------------- |
| `err`     | `any` | required | Value to test as an `FsError` type guard. |

Glob namespace aliases
----------------------

### <a id="gb"></a>gb

Alias for the globber helper namespace.

Namespace alias for [`globber`](#globber); has no call parameters.

### <a id="globber"></a>globber

Alias for the globber helper namespace.

Namespace containing [`micro`](#micro), [`mini`](#mini), and [`pico`](#pico); it has no call parameters.

### <a id="micro"></a>micro

Creates a glob matcher backed by micromatch.

| Parameter | Type                                       | Default     | Description            |
| --------- | ------------------------------------------ | ----------- | ---------------------- |
| `glob`    | `Parameters<typeof micromatch.matcher>[0]` | required    | Pattern(s) to match.   |
| `options` | `Parameters<typeof micromatch.matcher>[1]` | `undefined` | Matcher configuration. |

### <a id="mini"></a>mini

Creates a glob matcher backed by minimatch.

| Parameter | Type                                     | Default     | Description            |
| --------- | ---------------------------------------- | ----------- | ---------------------- |
| `glob`    | `Parameters<typeof minimatch.filter>[0]` | required    | Pattern to match.      |
| `options` | `Parameters<typeof minimatch.filter>[1]` | `undefined` | Matcher configuration. |

### <a id="pico"></a>pico

Creates a glob matcher backed by picomatch.

| Parameter | Type                              | Default     | Description            |
| --------- | --------------------------------- | ----------- | ---------------------- |
| `glob`    | `Parameters<typeof picomatch>[0]` | required    | Pattern to match.      |
| `options` | `Parameters<typeof picomatch>[1]` | `undefined` | Matcher configuration. |
