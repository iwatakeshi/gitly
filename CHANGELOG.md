# Changelog

Notable changes to gitly, from the first publish through the current release. Dates are the dates of the git tags.

## [4.0.1] - 2026-12-04

### Fixed

- A cached clone finds the archive it wrote. The lookup no longer adds a second `.tar.gz`.
- The test runner loads its hook from a `file://` URL, so the suite starts on Windows.

## [4.0.0] - 2026-12-04

### Changed

- Requires Node.js 22 or newer.
- Archive extraction uses tar 8. An extract filter receives a tar 8 `ReadEntry`. Read the entry body with `entry.bytes()`, `entry.text()`, or `entry.body`.
- Updated axios to 1.22.

### Changed internally

- Replaced Jest with the Node.js test runner.
- GitHub Actions tests Node 22, 24, and 26. CodeQL uses the current action.

## [3.2.4] - 2026-04-17

### Security

- Updated axios and the rest of the dependency tree, including the tar path-traversal fixes carried in this range.

## [3.2.3] - 2026-03-02

### Security

- Updated tar through 7.5.7 and axios through 1.13.5.

## [3.2.2] - 2026-01-17

### Changed

- Documented the `proxy` option.
- Updated tar to 7.5.3.

## [3.2.1] - 2025-11-30

### Added

- `proxy` option. When it is omitted, requests use `https_proxy` or `http_proxy`.

### Fixed

- shelljs is imported as a module with a default export.
- Corrected the `unknown` error type name.

## [3.2.0] - 2025-11-17

### Security

- Updated tar to 7.5.2 and js-yaml to 3.14.2.

## [3.1.1] - 2025-09-25

### Changed

- Updated dependencies.

## [3.1.0] - 2025-03-12

### Changed

- The package is `"type": "module"` and publishes both ESM and CommonJS builds from `dist/`.

## [3.0.3] - 2025-01-01

### Security

- Updated cross-spawn to 7.0.6.

## [3.0.2] - 2024-09-22

### Changed

- Updated dependencies.

## [3.0.1] - 2024-07-30

### Security

- Updated braces to 3.0.3.

### Changed

- Updated dependencies.

## [3.0.0] - 2024-05-12

### Changed

- Requires Node.js 20.
- Imports of Node built-ins use the `node:` prefix.

## [2.5.3] - 2024-04-09

### Security

- Updated follow-redirects to 1.15.6 and tar to 6.2.1.

### Fixed

- shelljs is a runtime dependency.

## [2.5.2] - 2024-02-17

### Changed

- A git clone drops the `.git` directory before the archive is created.

## [2.5.1] - 2024-02-17

### Fixed

- Cloning replaces a previous cache entry before fetching the remote again.
- Archive URL helper is named `getArchiveUrl`. The download module file is `download`.

## [2.5.0] - 2024-02-15

### Added

- `clone`, re-exported from the package. `backend: 'git'` clones with the local git installation.
- `main` is refreshed the same way as `master`.

### Fixed

- Archive paths work on Windows.

## [2.4.8] - 2024-01-01

### Changed

- Updated dependencies.

## [2.4.7] - 2023-11-30

### Changed

- Updated dependencies.

## [2.4.6] - 2023-10-28

### Security

- Updated `@babel/traverse` to 7.23.2.

### Changed

- Updated dependencies.

## [2.4.5] - 2023-09-16

### Changed

- Updated dependencies.

## [2.4.4] - 2023-07-29

### Changed

- Declared the supported Node.js version in `engines`.
- Updated dependencies.

## [2.4.3] - 2023-07-04

### Changed

- Updated dependencies.

## [2.4.2] - 2023-04-05

### Changed

- Updated dependencies.

## [2.4.1] - 2023-03-07

### Changed

- Updated dependencies.

## [2.4.0] - 2023-02-08

### Added

- `headers` option, passed through to the download request.

### Changed

- Repository strings are parsed with the `URL` class.

## [2.3.0] - 2023-01-21

### Fixed

- The published `.d.ts` build.

## [2.2.3] - 2023-01-01

### Fixed

- Download requests that failed inside `fetch`.

### Changed

- The project uses npm again. Yarn lockfiles were removed.

## [2.2.2] - 2022-09-02

### Changed

- Updated dependencies.

## [2.2.1] - 2022-07-07

### Changed

- Updated dependencies.

## [2.2.0] - 2022-05-14

### Security

- Updated minimist to 1.2.6.

### Changed

- TypeScript skips library checks. The workflow and ESLint setup were refreshed.

## [2.1.6] - 2022-03-02

### Security

- Updated tmpl, ansi-regex, shelljs, and follow-redirects.

## [2.1.5] - 2021-08-31

### Changed

- Updated dependencies. This range also contained the 2.1.4 version bump.

## [2.1.3] - 2021-08-06

### Changed

- Updated dependencies and trimmed unused ESLint plugins.

## [2.1.2] - 2021-07-08

### Fixed

- GitHub Actions.

## [2.1.1] - 2021-06-02

### Security

- Updated browserslist to 4.16.6.

### Changed

- Updated dependencies and the workflows.

## [2.1.0] - 2021-05-08

### Fixed

- Backported a fix for [#9](https://github.com/iwatakeshi/gitly/issues/9).

### Changed

- npm replaces Yarn for install and release scripts.

## [2.0.3] - 2021-03-27

### Changed

- Updated dependencies.

## [2.0.2] - 2021-02-02

### Fixed

- The example in the readme.

## [2.0.1] - 2021-01-05

### Security

- Updated axios to 0.21.1 and node-notifier to 8.0.1.

## [2.0.0] - 2020-12-19

### Changed

- `fetch` is now `download`.
- The default export downloads a repository and extracts it. It returns the archive path and the destination.

### Changed internally

- ESLint replaces TSLint.

## [1.1.10] - 2020-09-23

### Added

- CodeQL analysis.

### Changed

- Updated dependencies.

## [1.1.9] - 2020-07-22

### Security

- Updated lodash to 4.17.19.

## [1.1.8] - 2020-07-15

### Changed

- Updated dependencies.

## [1.1.7] - 2020-06-17

### Changed

- Updated dependencies.

## [1.1.6] - 2020-04-20

### Changed

- Updated dependencies.

## [1.1.5] - 2020-03-16

### Changed

- Formatting uses Prettier and single quotes.
- Updated dependencies.

## [1.1.4] - 2020-03-16

### Security

- Updated acorn to 5.7.4.

## [1.1.3] - 2020-01-04

### Fixed

- The readme.

## [1.1.2] - 2019-11-29

### Added

- Code coverage in the test workflow.

## [1.1.1] - 2019-11-21

### Fixed

- The readme.

## [1.1.0] - 2019-11-21

### Added

- `throw` option. A failed download raises an error only when this is set.
- Typed errors for download and extract failures.

### Fixed

- Hidden directories are preserved.

## [1.1.0-0] - 2019-11-16

### Added

- The first cut of the typed errors, later released as 1.1.0.

## [1.0.6] - 2019-11-15

### Changed

- Adjusted the exists tests.

## [1.0.5] - 2019-11-13

### Changed

- Added package keywords.

## [1.0.4] - 2019-11-11

### Fixed

- A `.git` suffix is removed from repository URLs.

## [1.0.3] - 2019-11-10

### Fixed

- The readme.

## [1.0.2] - 2019-11-10

### Fixed

- The `main` entry in package.json.

## [1.0.1] - 2019-11-10

### Added

- Published type declarations.
- Continuous integration on Node 10.

## [1.0.0] - 2019-11-10

### Added

- First release. Download and extract a GitHub, GitLab, or Bitbucket repository, with an optional URL filter.

[4.0.1]: https://github.com/iwatakeshi/gitly/releases/tag/v4.0.1
[4.0.0]: https://github.com/iwatakeshi/gitly/releases/tag/v4.0.0
[3.2.4]: https://github.com/iwatakeshi/gitly/releases/tag/v3.2.4
[3.2.3]: https://github.com/iwatakeshi/gitly/releases/tag/v3.2.3
[3.2.2]: https://github.com/iwatakeshi/gitly/releases/tag/v3.2.2
[3.2.1]: https://github.com/iwatakeshi/gitly/releases/tag/v3.2.1
[3.2.0]: https://github.com/iwatakeshi/gitly/releases/tag/v3.2.0
[3.1.1]: https://github.com/iwatakeshi/gitly/releases/tag/v3.1.1
[3.1.0]: https://github.com/iwatakeshi/gitly/releases/tag/v3.1.0
[3.0.3]: https://github.com/iwatakeshi/gitly/releases/tag/v3.0.3
[3.0.2]: https://github.com/iwatakeshi/gitly/releases/tag/v3.0.2
[3.0.1]: https://github.com/iwatakeshi/gitly/releases/tag/v3.0.1
[3.0.0]: https://github.com/iwatakeshi/gitly/releases/tag/v3.0.0
[2.5.3]: https://github.com/iwatakeshi/gitly/releases/tag/v2.5.3
[2.5.2]: https://github.com/iwatakeshi/gitly/releases/tag/v2.5.2
[2.5.1]: https://github.com/iwatakeshi/gitly/releases/tag/v2.5.1
[2.5.0]: https://github.com/iwatakeshi/gitly/releases/tag/v2.5.0
[2.4.8]: https://github.com/iwatakeshi/gitly/releases/tag/v2.4.8
[2.4.7]: https://github.com/iwatakeshi/gitly/releases/tag/v2.4.7
[2.4.6]: https://github.com/iwatakeshi/gitly/releases/tag/v2.4.6
[2.4.5]: https://github.com/iwatakeshi/gitly/releases/tag/v2.4.5
[2.4.4]: https://github.com/iwatakeshi/gitly/releases/tag/v2.4.4
[2.4.3]: https://github.com/iwatakeshi/gitly/releases/tag/v2.4.3
[2.4.2]: https://github.com/iwatakeshi/gitly/releases/tag/v2.4.2
[2.4.1]: https://github.com/iwatakeshi/gitly/releases/tag/v2.4.1
[2.4.0]: https://github.com/iwatakeshi/gitly/releases/tag/v2.4.0
[2.3.0]: https://github.com/iwatakeshi/gitly/releases/tag/v2.3.0
[2.2.3]: https://github.com/iwatakeshi/gitly/releases/tag/v2.2.3
[2.2.2]: https://github.com/iwatakeshi/gitly/releases/tag/v2.2.2
[2.2.1]: https://github.com/iwatakeshi/gitly/releases/tag/v2.2.1
[2.2.0]: https://github.com/iwatakeshi/gitly/releases/tag/v2.2.0
[2.1.6]: https://github.com/iwatakeshi/gitly/releases/tag/v2.1.6
[2.1.5]: https://github.com/iwatakeshi/gitly/releases/tag/v2.1.5
[2.1.3]: https://github.com/iwatakeshi/gitly/releases/tag/v2.1.3
[2.1.2]: https://github.com/iwatakeshi/gitly/releases/tag/v2.1.2
[2.1.1]: https://github.com/iwatakeshi/gitly/releases/tag/v2.1.1
[2.1.0]: https://github.com/iwatakeshi/gitly/releases/tag/v2.1.0
[2.0.3]: https://github.com/iwatakeshi/gitly/releases/tag/v2.0.3
[2.0.2]: https://github.com/iwatakeshi/gitly/releases/tag/v2.0.2
[2.0.1]: https://github.com/iwatakeshi/gitly/releases/tag/v2.0.1
[2.0.0]: https://github.com/iwatakeshi/gitly/releases/tag/v2.0.0
[1.1.10]: https://github.com/iwatakeshi/gitly/releases/tag/v1.1.10
[1.1.9]: https://github.com/iwatakeshi/gitly/releases/tag/v1.1.9
[1.1.8]: https://github.com/iwatakeshi/gitly/releases/tag/v1.1.8
[1.1.7]: https://github.com/iwatakeshi/gitly/releases/tag/v1.1.7
[1.1.6]: https://github.com/iwatakeshi/gitly/releases/tag/v1.1.6
[1.1.5]: https://github.com/iwatakeshi/gitly/releases/tag/v1.1.5
[1.1.4]: https://github.com/iwatakeshi/gitly/releases/tag/v1.1.4
[1.1.3]: https://github.com/iwatakeshi/gitly/releases/tag/v1.1.3
[1.1.2]: https://github.com/iwatakeshi/gitly/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/iwatakeshi/gitly/releases/tag/v1.1.1
[1.1.0]: https://github.com/iwatakeshi/gitly/compare/v1.1.0-0...v1.1.0
[1.1.0-0]: https://github.com/iwatakeshi/gitly/compare/v1.0.6...v1.1.0-0
[1.0.6]: https://github.com/iwatakeshi/gitly/compare/v1.0.5...v1.0.6
[1.0.5]: https://github.com/iwatakeshi/gitly/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/iwatakeshi/gitly/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/iwatakeshi/gitly/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/iwatakeshi/gitly/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/iwatakeshi/gitly/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/iwatakeshi/gitly/releases/tag/v1.0.0
