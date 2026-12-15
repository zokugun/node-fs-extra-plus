Mode Reference
==============


The `mode` helpers wrap Unix permission bits in typed utilities. Helpers accept the [`Mode`](#Mode) union and convert, compare, or apply permissions without throwing; handle failures through the returned [`Result`](https://github.com/zokugun/node-xtry).

Table of contents
-----------------

- [Representations at a Glance](#representations-at-a-glance)
- [Number Mode](#number-mode)
- [Object Mode](#object-mode)
- [Octal Mode](#octal-mode)
- [Stat Mode](#stat-mode)
- [Symbolic Mode](#symbolic-mode)
- [Operator Prefixes](#operator-prefixes)
- [Special Bits](#special-bits)
- [Conversion Helpers](#conversion-helpers)
- [Utility Helpers](#utility-helpers)
- [Examples](#examples)
- [Function and Type Details](#function-and-type-details)
   - [`Functions`](#functions)
      - [`equals`](#equals)
      - [`includes`](#includes)
      - [`isNumber`](#isNumber)
      - [`isObject`](#isObject)
      - [`isOctal`](#isOctal)
      - [`isStat`](#isStat)
      - [`isSymbolic`](#isSymbolic)
      - [`max`](#max)
      - [`merge`](#merge)
      - [`min`](#min)
      - [`normalize`](#normalize)
      - [`normalizeNumber`](#normalizeNumber)
      - [`normalizeObject`](#normalizeObject)
      - [`normalizeOctal`](#normalizeOctal)
      - [`normalizeStat`](#normalizeStat)
      - [`normalizeSymbolic`](#normalizeSymbolic)
      - [`sanitize`](#sanitize)
      - [`sanitizeNumber`](#sanitizeNumber)
      - [`setAsync`](#setAsync)
      - [`setSync`](#setSync)
      - [`toNumber`](#toNumber)
      - [`toObject`](#toObject)
      - [`toOctal`](#toOctal)
      - [`toStat`](#toStat)
      - [`toSymbolic`](#toSymbolic)
      - [`type`](#type)
   - [Exported types](#exported-types)
      - [`Mode`](#Mode)
      - [`ModeType`](#ModeType)
      - [`NumberMode`](#NumberMode)
      - [`ObjectMode`](#ObjectMode)
      - [`PermissionRecord`](#PermissionRecord)
      - [`SpecialRecord`](#SpecialRecord)
      - [`OctalMode`](#OctalMode)
      - [`StatMode`](#StatMode)
      - [`SymbolicMode`](#SymbolicMode)
      - [`FileType`](#FileType)

Representations at a Glance
---------------------------

| Representation | Type Alias                      | Example                                                     | Notes                                                                                                                        |
| -------------- | ------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Number mode    | [`NumberMode`](#NumberMode)     | `0o755`                                                     | Bitmask stored as an integer. Always clamped to `MASK (0o7777)` so it may include `SETUID`, `SETGID`, or `STICKY`.           |
| Object mode    | [`ObjectMode`](#ObjectMode)     | `{ user: { read: true, write: true, execute: true }, ... }` | Verbose boolean structure, great for programmatic editing. See its [properties](#ObjectMode).                                |
| Octal mode     | [`OctalMode`](#OctalMode)       | `0o755`, `0755`, `755`, `+644`                              | String of 1–4 octal digits. Allows optional chmod-style prefixes (`+`, `-`, `=`), shell escapes (`\`), or `0`/`0o` literals. |
| Stat mode      | [`StatMode`](#StatMode)         | `rwxr-xr-x`, `lrw-r--r--`, `--- --- --x`                    | POSIX `ls -l` strings. Accepts optional file-type prefix (`-`, `d`, `l`, …) and whitespace between triplets.                 |
| Symbolic mode  | [`SymbolicMode`](#SymbolicMode) | `u+rwx,g=rx,o-x`, `+x`, `a-`, `o+t,g-s`                     | `chmod` clause syntax with comma-separated operations, optional targets, and optional permissions per clause.                |

Number Mode
-----------

- Internal representation for almost every helper. Use `toNumber(mode)` to convert any input into a clamped value.
- Bits are masked by `MASK (0o7777)` so out-of-range integers simply drop unsupported bits.
- Call `sanitize(mode)` before writing to disk if you need portable behavior; on Windows it strips execute bits and converts to read-only or read-write depending on the write flag.

Object Mode
-----------

```typescript
export type ObjectMode = {
    user?: { read?: boolean; write?: boolean; execute?: boolean };
    group?: { read?: boolean; write?: boolean; execute?: boolean };
    others?: { read?: boolean; write?: boolean; execute?: boolean };
    all?: { read?: boolean; write?: boolean; execute?: boolean };
    special?: { setuid?: boolean; setgid?: boolean; sticky?: boolean };
};
```

Object modes support separate `user`, `group`, `others`, and `all` permission records, plus optional special bits. See the [`ObjectMode`](#ObjectMode) properties below for their types and defaults.

- Guarantees all flags are present, making it the safest option for UI forms or JSON configs.
- Use `toObject(mode)` to get the normalized object representation.
- Build an object directly and pass it to a converter such as `toNumber` or `toOctal`.

Octal Mode
----------

- Matches the strings typically passed to `chmod 0o755 file`.
- Accepted forms:
   - Plain digits: `755`
   - With leading zeros: `0755`, `00xx`
   - With `0o`/`0O` prefix: `0o755`
   - With shell escape: `\0755`
   - With single leading operator: `+644`, `-0o11`, `=077`
- Whitespace is trimmed prior to validation.
- Use `isOctal(value)` to quickly check a string without converting it.

Stat Mode
---------

- Human-readable mode used by `ls -l` and `stat` utilities.
- Accepts the standard `r`, `w`, `x`, `-` characters plus special execute markers (`s`, `S`, `t`, `T`, `X`).
- Optional elements:
   - File-type prefix (`-`, `d`, `l`, `p`, `s`, `c`, `b`, `D`).
   - Whitespace separators between permission triplets (`--- --- ---`).
- Triplets may include uppercase variants for sticky/setuid/setgid slots, matching the `fs` output.
- File-type prefixes indicate what kind of inode was inspected: `-` (regular file), `d` (directory), `l` (symlink), `p` (named pipe), `s` (socket), `c` (character device), `b` (block device), `D` (Solaris-style door). They do not affect permissions but help you visually distinguish entries.
- Execute-column markers carry extra meaning:
   - `s` / `S` in the user triplet show `SETUID` is enabled; lowercase `s` means execute is also enabled, uppercase `S` means execute is disabled.
   - `s` / `S` in the group triplet show `SETGID` (with the same lowercase/uppercase rule).
   - `t` / `T` in the others triplet show the sticky bit; lowercase `t` bundles execute, uppercase `T` indicates execute is off.
   - `X` appears in GNU `stat` output and indicates a conditional execute flag (execute applies only when the path is a directory or already had execute set elsewhere).
- Use `isStat(value)` to quickly check a string without converting it.

Symbolic Mode
-------------

- Mirrors the grammar accepted by `chmod`.
- Clause structure (`[targets][operator][permissions]`):
   - **Targets**: optional string containing any combination of `u`, `g`, `o`, or `a`. Missing targets default to `a` (all).
   - **Operator**: one of `+`, `-`, or `=`.
   - **Permissions**: zero or more of `r`, `w`, `x`, `s`, `t`, `X`. Empty permission lists are valid when combined with `+`, `-`, or `=` to express “do nothing” for that category.
- `X` works exactly like the GNU/`chmod` conditional execute flag: it only sets execute bits when the selected target already had execute or when the referenced path is a directory.
- Clauses are comma-separated; extra whitespace around commas is ignored. Duplicate permission letters within the same clause are rejected.
- Examples: `a+rwx`, `g-wx,u+s`, `+x`, `=`, `o+t,g-s`.

Operator Prefixes
-----------------

Both octal strings and symbolic clauses may include the `chmod` operators `+`, `-`, or `=`. They behave the same regardless of representation:

- `+`: grant the listed permissions in addition to the existing bits for the selected targets.
- `-`: remove the listed permissions while leaving unrelated bits untouched.
- `=`: replace the entire targeted block by clearing every bit before applying only the listed permissions.

Octal strings use a single leading operator (`+644`, `-0o22`, `=077`) to describe relative adjustments, while symbolic clauses may repeat the operator per clause (e.g., `g+w`, `o-x`).

Special Bits
------------

Three high-order bits sit above the normal read/write/execute masks and appear across every representation:

- `SETUID` (`0o4000`): when set on an executable file, processes run with the file owner's user ID; on directories, it can force new files to inherit ownership.
- `SETGID` (`0o2000`): mirrors `SETUID` but for the group ID; on directories it keeps new files within the directory's group.
- `STICKY` (`0o1000`): most visible on world-writable directories (like `/tmp`), ensuring only the file owner or root can remove entries.

In stat strings, these flags surface as the `s/S` markers for user/group and the `t/T` markers for others. Symbolic clauses refer to them via `u+s`, `g-s`, or `o+t`, and octal literals simply include the extra leading digit (e.g., `0o4755`).

Conversion Helpers
------------------

All converters return `Result<T, string>` and share the same error messages:

- `toNumber(mode)`: canonical bitmask, clamps to `MASK`.
- `toOctal(mode)`: stringified octal literal (always prefixed with `0o`).
- `toStat(mode)`: `rwxr-xr-x` style string.
- `toSymbolic(mode)`: minimal set of symbolic clauses (e.g., `u+rwx,g+rx,o+rx`).
- `toObject(mode)`: boolean structure described above.

Each helper accepts any `Mode` input: numbers, strings, or objects. Errors are surfaced through `Result.fails` so you can bubble them up unchanged.

Utility Helpers
---------------

- `equals(a, b)`: converts both values (preferring symbolic if either input is symbolic) and compares the normalized results.
- `includes(a, b)`: bitwise check to see if `a` already grants every permission present in `b`.
- `merge(...modes)`: bitwise OR across every input, returning a numeric mode inside a `Result`.
- `min(...modes)` / `max(...modes)`: track the smallest or largest numeric value.
- `sanitize(mode)`: normalize raw numbers, especially useful before writing permissions on Windows.

Examples
--------

```typescript
import { toOctal, toSymbolic, equals, merge } from '@zokugun/fs-extra-plus';

const mode = merge(0o640, 'u+x', { user: { read: true, write: true, execute: false }, group: { read: true, write: false, execute: false }, others: { read: false, write: false, execute: false }, special: { setuid: false, setgid: false, sticky: false } });
if(mode.fails) {
    throw new Error(mode.error);
}

const octal = toOctal(mode.value);
const symbolic = toSymbolic(mode.value);

console.log(octal.value);     // -> 0o764
console.log(symbolic.value);  // -> u+rwx,g+r,o-rwx
console.log(equals('0o764', symbolic.value)); // true
```

Function and Type Details
-------------------------

The root export exposes these functions through `mode`; the `/mode` entry point exports them directly. Each function and type below has its own subsection, with a description and parameter or property details.

### Functions

#### <a id="equals"></a>equals

Compares modes after converting them to a common representation.

| Parameter  | Type     | Default  | Description                                |
| ---------- | -------- | -------- | ------------------------------------------ |
| `mainMode` | `Mode`   | required | Mode compared against the other arguments. |
| `...modes` | `Mode[]` | `[]`     | Modes compared to `mainMode`.              |

#### <a id="includes"></a>includes

Checks whether a mode contains every permission bit requested by the other modes.

| Parameter  | Type     | Default  | Description                                      |
| ---------- | -------- | -------- | ------------------------------------------------ |
| `mainMode` | `Mode`   | required | Mode that may contain the requested permissions. |
| `...modes` | `Mode[]` | `[]`     | Modes whose permission bits must all be present. |

#### <a id="isNumber"></a>isNumber

Checks whether a value is a numeric mode.

| Parameter | Type      | Default  | Description                      |
| --------- | --------- | -------- | -------------------------------- |
| `value`   | `unknown` | required | Value to test as a numeric mode. |

#### <a id="isObject"></a>isObject

Checks whether a value is an object mode.

| Parameter | Type      | Default  | Description                      |
| --------- | --------- | -------- | -------------------------------- |
| `value`   | `unknown` | required | Value to test as an object mode. |

#### <a id="isOctal"></a>isOctal

Checks whether a value is an octal mode string.

| Parameter | Type      | Default  | Description                            |
| --------- | --------- | -------- | -------------------------------------- |
| `value`   | `unknown` | required | Value to test as an octal mode string. |

#### <a id="isStat"></a>isStat

Checks whether a value is a stat-style mode string.

| Parameter | Type      | Default  | Description                                |
| --------- | --------- | -------- | ------------------------------------------ |
| `value`   | `unknown` | required | Value to test as a stat-style mode string. |

#### <a id="isSymbolic"></a>isSymbolic

Checks whether a value is a symbolic mode string.

| Parameter | Type      | Default  | Description                              |
| --------- | --------- | -------- | ---------------------------------------- |
| `value`   | `unknown` | required | Value to test as a symbolic mode string. |

#### <a id="max"></a>max

Returns the greatest numeric value among the supplied modes.

| Parameter  | Type        | Default | Description                                            |
| ---------- | ----------- | ------- | ------------------------------------------------------ |
| `...modes` | `unknown[]` | `[]`    | Modes from which to return the greatest numeric value. |

#### <a id="merge"></a>merge

Combines permission bits from the supplied modes.

| Parameter  | Type        | Default | Description                               |
| ---------- | ----------- | ------- | ----------------------------------------- |
| `...modes` | `unknown[]` | `[]`    | Modes whose permission bits are combined. |

#### <a id="min"></a>min

Returns the least numeric value among the supplied modes.

| Parameter  | Type        | Default | Description                                         |
| ---------- | ----------- | ------- | --------------------------------------------------- |
| `...modes` | `unknown[]` | `[]`    | Modes from which to return the least numeric value. |

#### <a id="normalize"></a>normalize

Validates and normalizes a mode while retaining its representation.

| Parameter | Type      | Default  | Description                                                         |
| --------- | --------- | -------- | ------------------------------------------------------------------- |
| `value`   | `unknown` | required | Value to validate and normalize while retaining its representation. |

#### <a id="normalizeNumber"></a>normalizeNumber

Validates a value and normalizes it as a numeric mode.

| Parameter | Type      | Default  | Description                          |
| --------- | --------- | -------- | ------------------------------------ |
| `value`   | `unknown` | required | Value to validate as a numeric mode. |

#### <a id="normalizeObject"></a>normalizeObject

Validates a value and normalizes it as an object mode.

| Parameter | Type      | Default  | Description                          |
| --------- | --------- | -------- | ------------------------------------ |
| `value`   | `unknown` | required | Value to validate as an object mode. |

#### <a id="normalizeOctal"></a>normalizeOctal

Validates a value and normalizes it as an octal mode.

| Parameter | Type      | Default  | Description                         |
| --------- | --------- | -------- | ----------------------------------- |
| `value`   | `unknown` | required | Value to validate as an octal mode. |

#### <a id="normalizeStat"></a>normalizeStat

Validates a value and normalizes it as a stat-style mode.

| Parameter | Type      | Default  | Description                             |
| --------- | --------- | -------- | --------------------------------------- |
| `value`   | `unknown` | required | Value to validate as a stat-style mode. |

#### <a id="normalizeSymbolic"></a>normalizeSymbolic

Validates a value and normalizes it as a symbolic mode.

| Parameter | Type      | Default  | Description                           |
| --------- | --------- | -------- | ------------------------------------- |
| `value`   | `unknown` | required | Value to validate as a symbolic mode. |

#### <a id="sanitize"></a>sanitize

Normalizes a mode for filesystem use, accounting for platform behavior.

| Parameter | Type   | Default  | Description                          |
| --------- | ------ | -------- | ------------------------------------ |
| `mode`    | `Mode` | required | Mode to sanitize for filesystem use. |

#### <a id="sanitizeNumber"></a>sanitizeNumber

Sanitizes numeric permissions for filesystem use.

| Parameter | Type         | Default  | Description               |
| --------- | ------------ | -------- | ------------------------- |
| `mode`    | `NumberMode` | required | Numeric mode to sanitize. |

#### <a id="setAsync"></a>setAsync

Applies permissions to a path asynchronously.

| Parameter | Type       | Default  | Description           |
| --------- | ---------- | -------- | --------------------- |
| `path`    | `PathLike` | required | Target path.          |
| `mode`    | `Mode`     | required | Permissions to apply. |

#### <a id="setSync"></a>setSync

Applies permissions to a path synchronously.

| Parameter | Type       | Default  | Description           |
| --------- | ---------- | -------- | --------------------- |
| `path`    | `PathLike` | required | Target path.          |
| `mode`    | `Mode`     | required | Permissions to apply. |

#### <a id="toNumber"></a>toNumber

Converts a mode to its numeric permission bitmask.

| Parameter | Type      | Default  | Description                                  |
| --------- | --------- | -------- | -------------------------------------------- |
| `mode`    | `unknown` | required | Value to convert to numeric permission bits. |

#### <a id="toObject"></a>toObject

Converts a mode to its object representation.

| Parameter | Type      | Default  | Description                       |
| --------- | --------- | -------- | --------------------------------- |
| `mode`    | `unknown` | required | Value to convert to object flags. |

#### <a id="toOctal"></a>toOctal

Converts a mode to an octal string.

| Parameter | Type      | Default  | Description                          |
| --------- | --------- | -------- | ------------------------------------ |
| `mode`    | `unknown` | required | Value to convert to an octal string. |

#### <a id="toStat"></a>toStat

Converts a mode to a stat-style permission string.

| Parameter | Type      | Default  | Description                              |
| --------- | --------- | -------- | ---------------------------------------- |
| `mode`    | `unknown` | required | Value to convert to a stat-style string. |

#### <a id="toSymbolic"></a>toSymbolic

Converts a mode to symbolic permission clauses.

| Parameter | Type      | Default  | Description                           |
| --------- | --------- | -------- | ------------------------------------- |
| `mode`    | `unknown` | required | Value to convert to symbolic clauses. |

#### <a id="type"></a>type

Returns the detected representation for a mode value, or `null` if it is unrecognized.

| Parameter | Type      | Default  | Description                                                                  |
| --------- | --------- | -------- | ---------------------------------------------------------------------------- |
| `value`   | `unknown` | required | Value whose representation should be detected; unknown input returns `null`. |

### Exported types

#### <a id="Mode"></a>Mode

Union of [`NumberMode`](#NumberMode), [`ObjectMode`](#ObjectMode), [`OctalMode`](#OctalMode), [`StatMode`](#StatMode), and [`SymbolicMode`](#SymbolicMode).

#### <a id="ModeType"></a>ModeType

`'number' | 'object' | 'octal' | 'stat' | 'symbolic'`. Returned by [`type`](#type) for recognized values.

#### <a id="NumberMode"></a>NumberMode

`number`: permission bitmask clamped to `MASK (0o7777)`.

#### <a id="ObjectMode"></a>ObjectMode

A structured permission object that assigns permissions by user class and optionally includes special bits.

| Property  | Type               | Default     | Description                              |
| --------- | ------------------ | ----------- | ---------------------------------------- |
| `user`    | `PermissionRecord` | `undefined` | Owner permissions.                       |
| `group`   | `PermissionRecord` | `undefined` | Group permissions.                       |
| `others`  | `PermissionRecord` | `undefined` | Other-user permissions.                  |
| `all`     | `PermissionRecord` | `undefined` | Permissions applied to all user classes. |
| `special` | `SpecialRecord`    | `undefined` | Special permission bits.                 |

#### <a id="PermissionRecord"></a>PermissionRecord

A set of optional read, write, and execute flags for one user class.

| Property  | Type      | Default     | Description         |
| --------- | --------- | ----------- | ------------------- |
| `read`    | `boolean` | `undefined` | Read permission.    |
| `write`   | `boolean` | `undefined` | Write permission.   |
| `execute` | `boolean` | `undefined` | Execute permission. |

#### <a id="SpecialRecord"></a>SpecialRecord

Optional setuid, setgid, and sticky permission flags.

| Property | Type      | Default     | Description       |
| -------- | --------- | ----------- | ----------------- |
| `setuid` | `boolean` | `undefined` | Set-user-ID bit.  |
| `setgid` | `boolean` | `undefined` | Set-group-ID bit. |
| `sticky` | `boolean` | `undefined` | Sticky bit.       |

#### <a id="OctalMode"></a>OctalMode

Octal mode string, optionally prefixed by chmod-style `+`, `-`, or `=` operator.

#### <a id="StatMode"></a>StatMode

`ls -l`-style permission string, optionally prefixed with a file type.

#### <a id="SymbolicMode"></a>SymbolicMode

Symbolic chmod expression.

#### <a id="FileType"></a>FileType

File-type marker supported by stat-style modes.

| Value | Meaning           |
| ----- | ----------------- |
| `'d'` | Directory.        |
| `'l'` | Symbolic link.    |
| `'p'` | Named pipe.       |
| `'s'` | Socket.           |
| `'c'` | Character device. |
| `'b'` | Block device.     |
| `'D'` | Door.             |
| `'-'` | Regular file.     |
