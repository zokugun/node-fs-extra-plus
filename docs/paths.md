Path Function and Type Details
==============================

The `/path` entry point re-exports these helpers from `@zokugun/fs-path`.

Table of contents
-----------------

- [`absolute`](#absolute)
- [`baseExt`](#baseExt)
- [`baseName`](#baseName)
- [`ext`](#ext)
- [`ext.add`](#ext-add)
- [`ext.ensure`](#ext-ensure)
- [`ext.get`](#ext-get)
- [`ext.remove`](#ext-remove)
- [`ext.replace`](#ext-replace)
- [`ext.trim`](#ext-trim)
- [`isAbsolute`](#isAbsolute)
- [`isInDir`](#isInDir)
- [`isInDirs`](#isInDirs)
- [`isSafePath`](#isSafePath)
- [`isSafeSegment`](#isSafeSegment)
- [`join`](#join)
- [`matchesGlob`](#matchesGlob)
- [`normalize`](#normalize)
- [`parentName`](#parentName)
- [`parentPath`](#parentPath)
- [`relative`](#relative)
- [`resolve`](#resolve)
- [`sanitizePath`](#sanitizePath)
   - [`PathSanitizeOptions`](#PathSanitizeOptions)
- [`sanitizeSegment`](#sanitizeSegment)
     - [`SegmentSanitizeOptions`](#SegmentSanitizeOptions)
- [`untildify`](#untildify)
- [`validatePath`](#validatePath)
- [`validateSegment`](#validateSegment)
- [Path option types](#path-option-types)
   - [`PathSafetyOptions`](#PathSafetyOptions)
   - [`ExtOptions`](#ExtOptions)
- [PlatformPath type](#platformpath-type)
   - [`PlatformPath`](#PlatformPath)
   - [`delimiter`](#delimiter)
   - [`separator`](#separator)
   - [`posix`](#posix)
   - [`win32`](#win32)
- [Sanitizer type](#sanitizer-type)
   - [`Sanitizer`](#Sanitizer)
   - [`SanitizerOptions`](#SanitizerOptions)
   - [`Sanitizer.getInstance`](#Sanitizer.getInstance)
   - [`Sanitizer.isSafePath`](#Sanitizer.isSafePath)
   - [`Sanitizer.isSafeSegment`](#Sanitizer.isSafeSegment)
   - [`Sanitizer.sanitizePath`](#Sanitizer.sanitizePath)
      - [`SanitizerPathOptions`](#SanitizerPathOptions)
   - [`Sanitizer.sanitizeSegment`](#Sanitizer.sanitizeSegment)
      - [`SanitizerSegmentOptions`](#SanitizerSegmentOptions)
   - [`Sanitizer.validatePath`](#Sanitizer.validatePath)
   - [`Sanitizer.validateSegment`](#Sanitizer.validateSegment)

### <a id="absolute"></a>absolute

Resolves the supplied path segments to an absolute path using the current platform's path rules.

| Parameter  | Type       | Default | Description                                     |
| ---------- | ---------- | ------- | ----------------------------------------------- |
| `...paths` | `string[]` | `[]`    | Path segments to resolve into an absolute path. |

### <a id="baseExt"></a>baseExt

Returns the extension of a path, optionally selecting a particular extension depth.

| Parameter | Type     | Default     | Description                               |
| --------- | -------- | ----------- | ----------------------------------------- |
| `path`    | `string` | required    | Path whose extension is returned.         |
| `length`  | `number` | `undefined` | Optional extension depth/length selector. |

### <a id="baseName"></a>baseName

Returns the final path component, optionally removing the requested extension.

| Parameter   | Type               | Default     | Description                                               |
| ----------- | ------------------ | ----------- | --------------------------------------------------------- |
| `path`      | `string`           | required    | Path whose final component is returned.                   |
| `extension` | `number \| string` | `undefined` | Optional extension to remove or numeric base-name option. |

### <a id="ext"></a>ext

An object exposing the extension functions listed in their own subsections below.

### <a id="ext-add"></a>ext.add

Adds an extension to a path.

| Parameter | Type     | Default  | Description               |
| --------- | -------- | -------- | ------------------------- |
| `path`    | `string` | required | Path to update.           |
| `ext`     | `string` | required | Extension text to append. |

### <a id="ext-ensure"></a>ext.ensure

Adds the extension only if it is not already present.

| Parameter | Type                        | Default     | Description                          |
| --------- | --------------------------- | ----------- | ------------------------------------ |
| `path`    | `string`                    | required    | Path to update.                      |
| `ext`     | `string`                    | required    | Extension text to ensure is present. |
| `options` | [`ExtOptions`](#ExtOptions) | `undefined` | Extension matching options.          |

### <a id="ext-get"></a>ext.get

Returns the extension, optionally including multiple extension components.

| Parameter | Type     | Default     | Description                               |
| --------- | -------- | ----------- | ----------------------------------------- |
| `path`    | `string` | required    | Path whose extension is returned.         |
| `depth`   | `number` | `undefined` | Number of extension components to return. |

### <a id="ext-remove"></a>ext.remove

Removes the specified extension from a path.

| Parameter | Type     | Default  | Description               |
| --------- | -------- | -------- | ------------------------- |
| `path`    | `string` | required | Path to update.           |
| `ext`     | `string` | required | Extension text to remove. |

### <a id="ext-replace"></a>ext.replace

Replaces the matching extension on a path.

| Parameter | Type                        | Default     | Description                 |
| --------- | --------------------------- | ----------- | --------------------------- |
| `path`    | `string`                    | required    | Path to update.             |
| `ext`     | `string`                    | required    | Replacement extension.      |
| `options` | [`ExtOptions`](#ExtOptions) | `undefined` | Extension matching options. |

### <a id="ext-trim"></a>ext.trim

Removes the recognized extension from a path.

| Parameter | Type                        | Default     | Description                 |
| --------- | --------------------------- | ----------- | --------------------------- |
| `path`    | `string`                    | required    | Path to trim.               |
| `options` | [`ExtOptions`](#ExtOptions) | `undefined` | Extension matching options. |

### <a id="isAbsolute"></a>isAbsolute

Checks whether a path is absolute under the selected path implementation.

| Parameter | Type     | Default  | Description   |
| --------- | -------- | -------- | ------------- |
| `path`    | `string` | required | Path to test. |

### <a id="isInDir"></a>isInDir

Checks whether a candidate path is inside the specified directory.

| Parameter | Type     | Default  | Description                                       |
| --------- | -------- | -------- | ------------------------------------------------- |
| `path`    | `string` | required | Candidate path.                                   |
| `dir`     | `string` | required | Directory against which the candidate is checked. |

### <a id="isInDirs"></a>isInDirs

Checks whether a candidate path is inside any of the specified directories.

| Parameter     | Type       | Default  | Description                   |
| ------------- | ---------- | -------- | ----------------------------- |
| `path`        | `string`   | required | Candidate path.               |
| `directories` | `string[]` | required | Candidate parent directories. |

### <a id="isSafePath"></a>isSafePath

Checks whether a path is safe for the selected target platform and optional allowed parent directories.

| Parameter | Type                                      | Default     | Description                            |
| --------- | ----------------------------------------- | ----------- | -------------------------------------- |
| `path`    | `string`                                  | required    | Path to check.                         |
| `options` | [`PathSafetyOptions`](#PathSafetyOptions) | `undefined` | Allowed parent(s) and target platform. |

### <a id="isSafeSegment"></a>isSafeSegment

Checks whether a single path segment is safe for the selected target platform.

| Parameter | Type               | Default  | Description            |
| --------- | ------------------ | -------- | ---------------------- |
| `segment` | `string`           | required | Segment to check.      |
| `target`  | `Target \| 'auto'` | `'auto'` | Platform rules to use. |

### <a id="join"></a>join

Joins path segments using the selected path implementation.

| Parameter  | Type       | Default | Description                                              |
| ---------- | ---------- | ------- | -------------------------------------------------------- |
| `...paths` | `string[]` | `[]`    | Segments to join using the selected path implementation. |

### <a id="matchesGlob"></a>matchesGlob

Checks whether a path matches a glob pattern when the runtime provides this path API.

| Parameter | Type     | Default  | Description                                                                       |
| --------- | -------- | -------- | --------------------------------------------------------------------------------- |
| `path`    | `string` | required | Candidate path.                                                                   |
| `pattern` | `string` | required | Glob pattern to match. The function can be unavailable on older Node.js versions. |

### <a id="normalize"></a>normalize

Normalizes a path by resolving `.` and `..` segments and applying platform separators.

| Parameter | Type     | Default  | Description        |
| --------- | -------- | -------- | ------------------ |
| `path`    | `string` | required | Path to normalize. |

### <a id="parentName"></a>parentName

Returns the name of a path's parent directory.

| Parameter | Type     | Default  | Description                                   |
| --------- | -------- | -------- | --------------------------------------------- |
| `path`    | `string` | required | Path whose parent directory name is returned. |

### <a id="parentPath"></a>parentPath

Returns the parent directory path.

| Parameter | Type     | Default  | Description                              |
| --------- | -------- | -------- | ---------------------------------------- |
| `path`    | `string` | required | Path whose parent directory is returned. |

### <a id="relative"></a>relative

Calculates a relative path from one location to another.

| Parameter | Type     | Default  | Description       |
| --------- | -------- | -------- | ----------------- |
| `from`    | `string` | required | Starting path.    |
| `to`      | `string` | required | Destination path. |

### <a id="resolve"></a>resolve

Resolves path segments into an absolute path using the selected path implementation.

| Parameter  | Type       | Default | Description                              |
| ---------- | ---------- | ------- | ---------------------------------------- |
| `...paths` | `string[]` | `[]`    | Segments to resolve to an absolute path. |

### <a id="sanitizePath"></a>sanitizePath

Sanitizes a path for the requested filesystem target and, when provided, confines it to the allowed parent directory or directories.

| Parameter | Type                  | Default     | Description                                          |
| --------- | --------------------- | ----------- | ---------------------------------------------------- |
| `path`    | `string`              | required    | Path to sanitize.                                    |
| `options` | `PathSanitizeOptions` | `undefined` | Allowed parent(s), replacement, and target platform. |

#### <a id="PathSanitizeOptions"></a>PathSanitizeOptions

Controls the allowed parent directories and sanitization rules for `sanitizePath`.

| Property      | Type                         | Default         | Description                             |
| ------------- | ---------------------------- | --------------- | --------------------------------------- |
| `parent`      | `string \| null`             | `undefined`     | Single allowed parent directory.        |
| `parents`     | `string \| string[] \| null` | `undefined`     | One or more allowed parent directories. |
| `replacement` | `string \| null`             | Target-specific | Replacement for unsafe characters.      |
| `target`      | `Target \| 'auto'`           | `'auto'`        | Target filesystem rules.                |

### <a id="sanitizeSegment"></a>sanitizeSegment

Sanitizes a single path segment for the requested filesystem target.

| Parameter | Type                     | Default     | Description                      |
| --------- | ------------------------ | ----------- | -------------------------------- |
| `segment` | `string`                 | required    | Segment to sanitize.             |
| `options` | `SegmentSanitizeOptions` | `undefined` | Replacement and target platform. |

#### <a id="SegmentSanitizeOptions"></a>SegmentSanitizeOptions

Controls replacement and platform rules for `sanitizeSegment`.

| Property      | Type               | Default         | Description                        |
| ------------- | ------------------ | --------------- | ---------------------------------- |
| `replacement` | `string \| null`   | Target-specific | Replacement for unsafe characters. |
| `target`      | `Target \| 'auto'` | `'auto'`        | Target filesystem rules.           |

### <a id="untildify"></a>untildify

Expands a leading `~` in a path to the current user's home directory.

| Parameter | Type     | Default  | Description                                 |
| --------- | -------- | -------- | ------------------------------------------- |
| `path`    | `string` | required | Path whose leading home marker is expanded. |

### <a id="validatePath"></a>validatePath

Validates that a path is safe for the requested target and allowed parent directories, returning a result describing success or failure.

| Parameter | Type                                      | Default     | Description                            |
| --------- | ----------------------------------------- | ----------- | -------------------------------------- |
| `path`    | `string`                                  | required    | Path to validate.                      |
| `options` | [`PathSafetyOptions`](#PathSafetyOptions) | `undefined` | Allowed parent(s) and target platform. |

### <a id="validateSegment"></a>validateSegment

Validates a single path segment against the requested target's safety rules.

| Parameter | Type               | Default  | Description            |
| --------- | ------------------ | -------- | ---------------------- |
| `segment` | `string`           | required | Segment to validate.   |
| `target`  | `Target \| 'auto'` | `'auto'` | Platform rules to use. |

Path option types
-----------------

### <a id="PathSafetyOptions"></a>PathSafetyOptions

Controls the allowed parent directories and platform rules used by path-safety checks.

| Property  | Type                         | Default     | Description                                                                                             |
| --------- | ---------------------------- | ----------- | ------------------------------------------------------------------------------------------------------- |
| `parent`  | `string \| null`             | `undefined` | Single allowed parent directory.                                                                        |
| `parents` | `string \| string[] \| null` | `undefined` | One or more allowed parent directories.                                                                 |
| `target`  | `Target \| 'auto'`           | `'auto'`    | Target filesystem rules: POSIX/universal, Linux/macOS variants, or Windows exFAT/FAT32/NTFS/safe rules. |

### <a id="ExtOptions"></a>ExtOptions

Controls how extension helpers match and process compound extensions.

| Property    | Type       | Default     | Description                                         |
| ----------- | ---------- | ----------- | --------------------------------------------------- |
| `depth`     | `number`   | `undefined` | Number of extension components to process.          |
| `ignore`    | `string[]` | `undefined` | Extension values ignored during matching.           |
| `maxLength` | `number`   | `undefined` | Maximum extension length accepted by the operation. |

PlatformPath type
-----------------

### <a id="PlatformPath"></a>PlatformPath

Platform-specific path utilities. Each property is listed separately; callable properties link to the corresponding function subsection above.

| Property          | Type                                                               | Default           | Description                            |
| ----------------- | ------------------------------------------------------------------ | ----------------- | -------------------------------------- |
| `delimiter`       | `':' \| ';'`                                                       | platform-specific | Separator for path-list values.        |
| `separator`       | `'/' \| '\\'`                                                      | platform-specific | Path-component separator.              |
| `posix`           | `PlatformPath`                                                     | n/a               | POSIX path implementation.             |
| `win32`           | `PlatformPath`                                                     | n/a               | Windows path implementation.           |
| `absolute`        | `(...paths: string[]) => string`                                   | n/a               | [`absolute`](#absolute).               |
| `baseExt`         | `(path: string, length?: number) => string`                        | n/a               | [`baseExt`](#baseExt).                 |
| `baseName`        | `(path: string, extension?: number \| string) => string`           | n/a               | [`baseName`](#baseName).               |
| `ext`             | `Ext`                                                              | n/a               | Extension helper object.               |
| `isAbsolute`      | `(path: string) => boolean`                                        | n/a               | [`isAbsolute`](#isAbsolute).           |
| `isInDir`         | `(path: string, dir: string) => boolean`                           | n/a               | [`isInDir`](#isInDir).                 |
| `isInDirs`        | `(path: string, directories: string[]) => boolean`                 | n/a               | [`isInDirs`](#isInDirs).               |
| `isSafePath`      | `(path: string, options?: PathSafetyOptions) => boolean`           | n/a               | [`isSafePath`](#isSafePath).           |
| `isSafeSegment`   | `(segment: string, target?: Target \| 'auto') => boolean`          | n/a               | [`isSafeSegment`](#isSafeSegment).     |
| `join`            | `(...paths: string[]) => string`                                   | n/a               | [`join`](#join).                       |
| `matchesGlob`     | `((path: string, pattern: string) => boolean) \| undefined`        | Node-dependent    | [`matchesGlob`](#matchesGlob).         |
| `normalize`       | `(path: string) => string`                                         | n/a               | [`normalize`](#normalize).             |
| `parentName`      | `(path: string) => string`                                         | n/a               | [`parentName`](#parentName).           |
| `parentPath`      | `(path: string) => string`                                         | n/a               | [`parentPath`](#parentPath).           |
| `relative`        | `(from: string, to: string) => string`                             | n/a               | [`relative`](#relative).               |
| `resolve`         | `(...paths: string[]) => string`                                   | n/a               | [`resolve`](#resolve).                 |
| `sanitizePath`    | `(path: string, options?: PathSanitizeOptions) => DResult<string>` | n/a               | [`sanitizePath`](#sanitizePath).       |
| `sanitizeSegment` | `(segment: string, options?: SegmentSanitizeOptions) => string`    | n/a               | [`sanitizeSegment`](#sanitizeSegment). |
| `untildify`       | `(path: string) => string`                                         | n/a               | [`untildify`](#untildify).             |
| `validatePath`    | `(path: string, options?: PathSafetyOptions) => DResult<string>`   | n/a               | [`validatePath`](#validatePath).       |
| `validateSegment` | `(segment: string, target?: Target \| 'auto') => DResult<string>`  | n/a               | [`validateSegment`](#validateSegment). |

### <a id="delimiter"></a>delimiter

Platform-specific path-list separator (`':'` on POSIX, `';'` on Windows). No parameters.

### <a id="separator"></a>separator

Platform-specific path-component separator (`'/'` on POSIX, `'\\'` on Windows). No parameters.

### <a id="posix"></a>posix

POSIX [`PlatformPath`](#PlatformPath) object. No parameters.

### <a id="win32"></a>win32

Windows [`PlatformPath`](#PlatformPath) object. No parameters.

Sanitizer type
--------------

### <a id="Sanitizer"></a>Sanitizer

Reusable path and segment sanitizer. The constructor accepts one `options` object.

### <a id="SanitizerOptions"></a>SanitizerOptions

Configures a reusable [`Sanitizer`](#Sanitizer), including its target platform and replacement callbacks.

| Property             | Type                      | Default          | Description                                                   |
| -------------------- | ------------------------- | ---------------- | ------------------------------------------------------------- |
| `additionalKeywords` | `RegExp[] \| null`        | `undefined`      | Additional keyword patterns to replace.                       |
| `maxLength`          | `number \| null`          | Target default   | Maximum sanitized length.                                     |
| `minLength`          | `number \| null`          | Target default   | Minimum sanitized length; values below one are raised to one. |
| `onEmpty`            | `EmptyListener \| null`   | Built-in handler | Callback used for an empty value.                             |
| `onKeyword`          | `ReplaceListener \| null` | Built-in handler | Callback used for keyword matches.                            |
| `onLeading`          | `ReplaceListener \| null` | Built-in handler | Callback used for unsafe leading characters.                  |
| `onTrailing`         | `ReplaceListener \| null` | Built-in handler | Callback used for unsafe trailing characters.                 |
| `replacement`        | `string \| null`          | Target default   | Replacement text.                                             |
| `target`             | `Target \| null`          | Platform default | Target filesystem rules.                                      |

### <a id="Sanitizer.getInstance"></a>Sanitizer.getInstance

Returns the cached sanitizer configured for the requested target platform.

| Parameter | Type     | Default  | Description                              |
| --------- | -------- | -------- | ---------------------------------------- |
| `target`  | `Target` | required | Platform rules for the cached sanitizer. |

### <a id="Sanitizer.isSafePath"></a>Sanitizer.isSafePath

Checks whether a path passes this sanitizer's safety rules.

| Parameter | Type     | Default  | Description    |
| --------- | -------- | -------- | -------------- |
| `path`    | `string` | required | Path to check. |

### <a id="Sanitizer.isSafeSegment"></a>Sanitizer.isSafeSegment

Checks whether a path segment passes this sanitizer's safety rules.

| Parameter | Type     | Default  | Description       |
| --------- | -------- | -------- | ----------------- |
| `segment` | `string` | required | Segment to check. |

### <a id="Sanitizer.sanitizePath"></a>Sanitizer.sanitizePath

Returns a sanitized path using this sanitizer's configuration and any per-call overrides.

| Parameter | Type                   | Default  | Description            |
| --------- | ---------------------- | -------- | ---------------------- |
| `path`    | `string`               | required | Path to sanitize.      |
| `options` | `SanitizerPathOptions` | `{}`     | Per-call path options. |

#### <a id="SanitizerPathOptions"></a>SanitizerPathOptions

Per-call overrides accepted only by [`Sanitizer.sanitizePath`](#Sanitizer.sanitizePath).

| Property      | Type               | Default           | Description                              |
| ------------- | ------------------ | ----------------- | ---------------------------------------- |
| `absolute`    | `boolean`          | `false`           | Treat the sanitized path as absolute.    |
| `replacement` | `string \| null`   | Sanitizer default | Override replacement text for this call. |
| `resolve`     | `Resolver \| null` | `null`            | Optional path resolver.                  |

### <a id="Sanitizer.sanitizeSegment"></a>Sanitizer.sanitizeSegment

Returns a sanitized segment using this sanitizer's configuration and any per-call overrides.

| Parameter | Type                      | Default  | Description               |
| --------- | ------------------------- | -------- | ------------------------- |
| `segment` | `string`                  | required | Segment to sanitize.      |
| `options` | `SanitizerSegmentOptions` | `{}`     | Per-call segment options. |

#### <a id="SanitizerSegmentOptions"></a>SanitizerSegmentOptions

Per-call override accepted only by [`Sanitizer.sanitizeSegment`](#Sanitizer.sanitizeSegment).

| Property      | Type             | Default           | Description                              |
| ------------- | ---------------- | ----------------- | ---------------------------------------- |
| `replacement` | `string \| null` | Sanitizer default | Override replacement text for this call. |

### <a id="Sanitizer.validatePath"></a>Sanitizer.validatePath

Validates a path against this sanitizer's configured rules.

| Parameter | Type     | Default  | Description       |
| --------- | -------- | -------- | ----------------- |
| `path`    | `string` | required | Path to validate. |

### <a id="Sanitizer.validateSegment"></a>Sanitizer.validateSegment

Validates a segment against this sanitizer's configured rules.

| Parameter | Type     | Default  | Description          |
| --------- | -------- | -------- | -------------------- |
| `segment` | `string` | required | Segment to validate. |
