[@zokugun/fs-extra-plus](https://github.com/zokugun/node-fs-extra-plus)
=======================================================================

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)
[![NPM Version](https://img.shields.io/npm/v/@zokugun/fs-extra-plus?color=brightgreen)](https://www.npmjs.com/package/@zokugun/fs-extra-plus)
[![NodeJS Version](https://img.shields.io/badge/node.js-%3E%3D%2018.20-green)](#requirements)
[![Modules](https://img.shields.io/badge/modules-ESM%20%7C%20CJS-green)](#requirements)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-f87171?logo=kofi&logoColor=white)](https://ko-fi.com/daiyam)
[![Liberapay](https://img.shields.io/badge/Liberapay-facc15?logo=liberapay&logoColor=black)](https://liberapay.com/daiyam/donate)
[![PayPal](https://img.shields.io/badge/PayPal-5277C3?logo=paypal&logoColor=white)](https://paypal.me/daiyam99)

> Wraps `node:fs` to fully typed functions that resolve to a `Result`. Includes additional helpers.

Overview
--------

`@zokugun/fs-extra-plus` is a TypeScript-first port and fork of [`fs-extra`](https://github.com/jprichardson/node-fs-extra). The goal is to keep the battle-tested surface area of `fs-extra` while:

- rewriting everything in strict TypeScript so typings always match the implementation,
- every functions resolves to a [`Result`](https://github.com/zokugun/node-xtry) object instead of throwing. So you handle errors explicitly without exceptions.
- tracking the latest Node.js `fs` additions (including `glob`, `mkdtempDisposable`, etc.),
- shipping first-party async and sync entry points to help bundlers tree-shake unused helpers,
- shipping mode helpers so you can translate permissions between number, octal, stat, symbolic, and object forms,
- providing an [API reference](#filesystem-operations) with parameter and property details in the [filesystem](docs/filesystem.md), [path](docs/paths.md), [type](docs/types.md), and [mode](docs/mode.md) references.

Installation
------------

```bash
npm add @zokugun/fs-extra-plus
```

Requirements
------------

- **Node.js**: `v18.20` or higher
- **Modules**: ECMAScript Modules (`ESM`) or CommonJS (`CJS`)

Usage
-----

**ESM / TypeScript**

```typescript
import { ensureDir, pathExists, readJson, type FsVoidResult } from '@zokugun/fs-extra-plus/async';

async function main(): Promise<FsVoidResult> {
    const dir = await ensureDir('dist/cache');
    if (dir.fails) {
        return dir;
    }

    const exists = await pathExists('package.json'); // always Success<boolean>
    if (exists.value) {
        const pkg = await readJson('package.json');
        if (pkg.fails) {
            return pkg;
        }

        console.log(pkg.value.name);
    }
}
```

**CommonJS**

```javascript
const { ensureDir, copy } = require('@zokugun/fs-extra-plus/sync');

function main() {
    const dir = ensureDir('dist/assets');
    if (dir.fails) {
        return dir;
    }

    const copy = copy('static/logo.svg', 'dist/assets/logo.svg');
    if (copy.fails) {
        return copy;
    }
}
```

Importing the API
-----------------

Choose the entry point that matches your runtime:

```typescript
import { copy, ensureDir, readJson } from '@zokugun/fs-extra-plus/async';
```

- `@zokugun/fs-extra-plus/async` exports asynchronous operations under their unsuffixed names.
- `@zokugun/fs-extra-plus/sync` exports synchronous operations under their unsuffixed names.
- `@zokugun/fs-extra-plus` exports both variants, with `Async` and `Sync` suffixes (for example, `copyAsync` and `copySync`).
- `@zokugun/fs-extra-plus/path` exports the path utilities described below.
- `@zokugun/fs-extra-plus/mode` exports the mode utilities described in the [Mode Reference](docs/mode.md).

The root entry point also exports shared helpers and types. The async and sync entries expose the filesystem and shared APIs, but not every helper available from the mixed root entry point.

Results and errors
------------------

Filesystem operations return a [`Result`](https://github.com/zokugun/node-xtry) instead of throwing filesystem errors. Check `fails` before reading `value`:

```typescript
const result = await readFile('notes.txt', 'utf8');

if (result.fails) {
    console.error(result.error);
}
else {
    console.log(result.value);
}
```

`FsResult<T>` describes a result with a value of type `T`.
- `FsVoidResult` is used for operations without a value.
- Errors are represented by `FsError` or Node.js filesystem errors. `FsError` includes a filesystem error code and may include a path.

Filesystem operations
---------------------

### Node.js filesystem wrappers

The following functions wrap the operation of the same name from `node:fs` or `node:fs/promises`:

| Function | Description |
| -------- | ----------- |
| [`access`](docs/filesystem.md#access) | Check a path's accessibility and permissions. |
| [`appendFile`](docs/filesystem.md#appendFile) | Append data to a file, creating it if the underlying operation permits. |
| [`chmod`](docs/filesystem.md#chmod), [`fchmod`](docs/filesystem.md#fchmod), [`lchmod`](docs/filesystem.md#lchmod) | Change permissions on a path, file descriptor, or link. |
| [`chown`](docs/filesystem.md#chown), [`fchown`](docs/filesystem.md#fchown), [`lchown`](docs/filesystem.md#lchown) | Change ownership on a path, file descriptor, or link. |
| [`close`](docs/filesystem.md#close) | Close a file descriptor. |
| [`copyFile`](docs/filesystem.md#copyFile) | Copy a file to a destination. |
| [`cp`](docs/filesystem.md#cp) | Copy files and directories recursively according to the supplied options. |
| [`exists`](docs/filesystem.md#exists) | Check whether a path exists. Prefer `pathExists` when using the higher-level helper API. |
| [`fdatasync`](docs/filesystem.md#fdatasync), [`fsync`](docs/filesystem.md#fsync) | Synchronize file data, or file data and metadata, to storage. |
| [`fstat`](docs/filesystem.md#fstat), [`lstat`](docs/filesystem.md#lstat), [`stat`](docs/filesystem.md#stat) | Get metadata for a file descriptor, a link itself, or a path's target. |
| [`ftruncate`](docs/filesystem.md#ftruncate), [`truncate`](docs/filesystem.md#truncate) | Set a file's length using a descriptor or path. |
| [`futimes`](docs/filesystem.md#futimes), [`lutimes`](docs/filesystem.md#lutimes), [`utimes`](docs/filesystem.md#utimes) | Set access and modification times using a descriptor, link, or path. |
| [`glob`](docs/filesystem.md#glob) | Find filesystem paths matching glob patterns. |
| [`link`](docs/filesystem.md#link) | Create a hard link. |
| [`mkdir`](docs/filesystem.md#mkdir) | Create a directory. |
| [`mkdtemp`](docs/filesystem.md#mkdtemp) | Create a uniquely named temporary directory. |
| [`mkdtempDisposable`](docs/filesystem.md#mkdtempDisposable) | Create a temporary directory with Node.js's disposable-directory interface. |
| [`open`](docs/filesystem.md#open) | Open a path and return a file descriptor. |
| [`openAsBlob`](docs/filesystem.md#openAsBlob) | Open a path as a `Blob` (async API only). |
| [`read`](docs/filesystem.md#read), [`readv`](docs/filesystem.md#readv) | Read from a descriptor into one or more buffers. |
| [`readFile`](docs/filesystem.md#readFile) | Read an entire file. |
| [`readdir`](docs/filesystem.md#readdir) | Read the entries in a directory. |
| [`readlink`](docs/filesystem.md#readlink) | Read a symbolic link's target. |
| [`realpath`](docs/filesystem.md#realpath) | Resolve a path to its canonical absolute path. |
| [`rename`](docs/filesystem.md#rename) | Rename or move a path. |
| [`rm`](docs/filesystem.md#rm) | Remove a path, optionally recursively. |
| [`rmdir`](docs/filesystem.md#rmdir) | Remove a directory. |
| [`statfs`](docs/filesystem.md#statfs) | Get filesystem statistics for a path. |
| [`symlink`](docs/filesystem.md#symlink) | Create a symbolic link. |
| [`unlink`](docs/filesystem.md#unlink) | Remove a file or symbolic link. |
| [`write`](docs/filesystem.md#write), [`writev`](docs/filesystem.md#writev) | Write one or more buffers to a descriptor. |
| [`writeFile`](docs/filesystem.md#writeFile) | Write data to a file. |

These are also exported as `Async` and `Sync` variants from the mixed root entry point where both implementations are available. `openAsBlob` is async-only.

### Higher-level filesystem helpers

| Function | Description |
| -------- | ----------- |
| [`copy`](docs/filesystem.md#copy) | Copy files or directories recursively, optionally filtering source paths with glob patterns or a callback. |
| [`createFile`](docs/filesystem.md#createFile), [`ensureFile`](docs/filesystem.md#ensureFile) | Create a file and ensure its parent directory exists; `ensureFile` leaves an existing file in place. |
| [`createLink`](docs/filesystem.md#createLink), [`ensureLink`](docs/filesystem.md#ensureLink) | Create a hard link; `ensureLink` leaves an existing destination in place. |
| [`createSymlink`](docs/filesystem.md#createSymlink), [`ensureSymlink`](docs/filesystem.md#ensureSymlink) | Create a symbolic link; `ensureSymlink` leaves an existing destination in place. |
| [`emptyDir`](docs/filesystem.md#emptyDir), [`emptydir`](docs/filesystem.md#emptydir) | Remove the contents of a directory while keeping the directory itself. |
| [`ensureDir`](docs/filesystem.md#ensureDir), [`mkdirp`](docs/filesystem.md#mkdirp), [`mkdirs`](docs/filesystem.md#mkdirs) | Create a directory and any missing parent directories. |
| [`isDir`](docs/filesystem.md#isDir), [`isFile`](docs/filesystem.md#isFile), [`isLink`](docs/filesystem.md#isLink), [`isSymlink`](docs/filesystem.md#isSymlink) | Check whether a path is a directory, regular file, link, or symbolic link. |
| [`isEmptyDir`](docs/filesystem.md#isEmptyDir), [`isNonEmptyDir`](docs/filesystem.md#isNonEmptyDir) | Check whether a directory has no entries or at least one entry. |
| [`isEmptyFile`](docs/filesystem.md#isEmptyFile), [`isNonEmptyFile`](docs/filesystem.md#isNonEmptyFile) | Check whether a file has zero bytes or at least one byte. |
| [`isExisting`](docs/filesystem.md#isExisting), [`pathExists`](docs/filesystem.md#pathExists) | Check whether a path exists without treating a missing path as an exceptional result. `isExisting` returns a boolean directly; `pathExists` returns a successful result containing a boolean. |
| [`makeTempDir`](docs/filesystem.md#makeTempDir), [`makeTempFile`](docs/filesystem.md#makeTempFile) | Create a temporary directory or generate a unique temporary file path, with helper-specific options. |
| [`move`](docs/filesystem.md#move) | Move a file or directory, using copy-and-remove behavior when a direct rename is not possible. |
| [`openAsHandle`](docs/filesystem.md#openAsHandle) | Open a path and return the library's `FileHandle` wrapper (async API only). |
| [`openDir`](docs/filesystem.md#openDir), [`opendir`](docs/filesystem.md#opendir) | Open a directory and return a directory handle. |
| [`outputFile`](docs/filesystem.md#outputFile) | Write data to a file, creating parent directories as needed. |
| [`outputJSON`](docs/filesystem.md#outputJSON), [`outputJson`](docs/filesystem.md#outputJson) | Serialize and write JSON, creating parent directories as needed. |
| [`outputTempFile`](docs/filesystem.md#outputTempFile) | Write data to a uniquely named temporary file. |
| [`readJSON`](docs/filesystem.md#readJSON), [`readJson`](docs/filesystem.md#readJson) | Read and parse a JSON file. |
| [`remove`](docs/filesystem.md#remove) | Remove a file, symbolic link, or directory recursively. |
| [`touch`](docs/filesystem.md#touch) | Create a file if needed and update its timestamps. |
| [`walk`](docs/filesystem.md#walk) | Traverse a directory tree. |
| [`writeJSON`](docs/filesystem.md#writeJSON), [`writeJson`](docs/filesystem.md#writeJson) | Serialize and write JSON to a file. |

The capitalized `JSON` and camel-cased `Json` forms are aliases. Options and platform behavior are defined by each function's TypeScript declarations.

### Streams and JSON helpers

| Export | Description |
| ------ | ----------- |
| [`createReadStream`](docs/filesystem.md#createReadStream) | Create a Node.js readable file stream. |
| [`createWriteStream`](docs/filesystem.md#createWriteStream) | Create a Node.js writable file stream. |
| [`stringifyJSON`](docs/filesystem.md#stringifyJSON), [`stringifyJson`](docs/filesystem.md#stringifyJson) | Serialize a value to JSON using the supplied stringify options. |
| [`stripBOM`](docs/filesystem.md#stripBOM), [`stripBom`](docs/filesystem.md#stripBom) | Remove a byte-order mark from the start of a string. |

### Checking filesystem errors

[`isFsError`](docs/filesystem.md#isFsError) identifies an error value as an `FsError`. Use this when handling library-specific filesystem validation errors separately from Node.js errors.

Path utilities
--------------

The path functions are re-exported from [`@zokugun/fs-path`](https://github.com/zokugun/node-fs-path) at the root and async/sync entry points, and are all available from the `/path` entry point:

| Function or value | Description |
| ----------------- | ----------- |
| [`absolute`](docs/paths.md#absolute) | Convert a path to an absolute path. |
| [`baseExt`](docs/paths.md#baseExt), [`ext`](docs/paths.md#ext) | Get a path's extension; `ext` also exposes extension operation methods. |
| [`baseName`](docs/paths.md#baseName) | Get the final component of a path. |
| [`delimiter`](docs/paths.md#delimiter), [`separator`](docs/paths.md#separator) | Platform-specific path delimiter and separator constants. |
| [`posix`](docs/paths.md#posix), [`win32`](docs/paths.md#win32) | POSIX and Windows `PlatformPath` objects, available from the `/path` entry point. |
| [`isAbsolute`](docs/paths.md#isAbsolute) | Check whether a path is absolute. |
| [`isInDir`](docs/paths.md#isInDir), [`isInDirs`](docs/paths.md#isInDirs) | Check whether a path is within one directory or any of several directories. |
| [`isSafePath`](docs/paths.md#isSafePath), [`isSafeSegment`](docs/paths.md#isSafeSegment) | Check whether a path or path segment passes the library's safety checks. |
| [`join`](docs/paths.md#join), [`normalize`](docs/paths.md#normalize), [`relative`](docs/paths.md#relative), [`resolve`](docs/paths.md#resolve) | Join, normalize, relativize, or resolve paths. |
| [`matchesGlob`](docs/paths.md#matchesGlob) | Check whether a path matches a glob pattern. |
| [`parentName`](docs/paths.md#parentName), [`parentPath`](docs/paths.md#parentPath) | Get a path's parent directory name or parent path. |
| [`sanitizePath`](docs/paths.md#sanitizePath), [`sanitizeSegment`](docs/paths.md#sanitizeSegment) | Sanitize a path or path segment. |
| [`untildify`](docs/paths.md#untildify) | Expand a leading home-directory marker in a path. |
| [`validatePath`](docs/paths.md#validatePath), [`validateSegment`](docs/paths.md#validateSegment) | Validate a path or path segment and report invalid input. |
| [`PlatformPath`](docs/paths.md#PlatformPath) | Type describing the platform-specific path API. |
| [`Sanitizer`](docs/paths.md#Sanitizer) | Sanitizer utility exported by `@zokugun/fs-path`. |

The root entry also exports [`gb`](docs/filesystem.md#gb) and [`globber`](docs/filesystem.md#globber), both aliases for the globber helper namespace. Its [`micro`](docs/filesystem.md#micro), [`mini`](docs/filesystem.md#mini), and [`pico`](docs/filesystem.md#pico) functions create matchers backed by micromatch, minimatch, and picomatch respectively; these optional matcher dependencies must be available to use the corresponding factory.

Modes
-----

The root entry exposes mode helpers through the `mode` namespace. The `/mode` entry point exposes those helpers directly. See the [Mode Reference](docs/mode.md) for supported representations, conversions, comparisons, and permission-setting helpers, and the [parameter index](docs/mode.md#equals) for their arguments and types.

Shared types and classes
------------------------

| Export | Description |
| ------ | ----------- |
| [`CopyFilter`](docs/filesystem.md#CopyFilter) | Callback type for filtering items during copy. |
| [`CopyOptions`](docs/filesystem.md#CopyOptions) | Options for `copy`. |
| [`Dir`](docs/types.md#Dir) | Directory-handle wrapper used by directory-opening helpers. |
| [`FileHandle`](docs/types.md#FileHandle) | File-handle wrapper used by `openAsHandle`. |
| [`FsError`](docs/types.md#FsError) | Error type for filesystem validation and helper-specific errors. |
| [`FsResult<T>`](docs/types.md#FsResult) | Result type containing either a successful value or an error. |
| [`FsVoidResult`](docs/types.md#FsVoidResult) | Result type for operations that do not return a value. |
| [`Globber`](docs/filesystem.md#Globber) | Predicate used to match paths in `walk`. |
| [`PlatformPath`](docs/paths.md#PlatformPath) | Path API type; also exported by the `/path` entry point. |
| [`ReadStreamOptions`](docs/filesystem.md#ReadStreamOptions) | Options for readable file streams. |
| [`StringifyJsonOptions`](docs/filesystem.md#StringifyJsonOptions) | Options for JSON serialization. |
| [`WalkFilter`](docs/filesystem.md#WalkFilter) | Callback type for filtering `walk` entries. |
| [`WalkItem`](docs/filesystem.md#WalkItem) | Directory entry yielded by `walk` in object mode. |
| [`WalkOptions`](docs/filesystem.md#WalkOptions) | Options for `walk`. |
| [`WalkSorter`](docs/filesystem.md#WalkSorter) | Comparator used to sort `walk` entries. |
| [`WriteStreamOptions`](docs/filesystem.md#WriteStreamOptions) | Options for writable file streams. |

Function overloads and the full option/property types are available in the linked references and the package's TypeScript declarations.

Donations
---------

Support this project by becoming a financial contributor.

<table>
    <tr>
        <td><img src="https://raw.githubusercontent.com/daiyam/assets/master/icons/256/funding_kofi.png" alt="Ko-fi" width="80px" height="80px"></td>
        <td><a href="https://ko-fi.com/daiyam" target="_blank">ko-fi.com/daiyam</a></td>
    </tr>
    <tr>
        <td><img src="https://raw.githubusercontent.com/daiyam/assets/master/icons/256/funding_liberapay.png" alt="Liberapay" width="80px" height="80px"></td>
        <td><a href="https://liberapay.com/daiyam/donate" target="_blank">liberapay.com/daiyam/donate</a></td>
    </tr>
    <tr>
        <td><img src="https://raw.githubusercontent.com/daiyam/assets/master/icons/256/funding_paypal.png" alt="PayPal" width="80px" height="80px"></td>
        <td><a href="https://paypal.me/daiyam99" target="_blank">paypal.me/daiyam99</a></td>
    </tr>
</table>

License
-------

Copyright &copy; 2026-present Baptiste Augrain

Licensed under the [MIT license](https://opensource.org/licenses/MIT).
