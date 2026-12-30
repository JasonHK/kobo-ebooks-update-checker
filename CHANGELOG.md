# Changelog

## [2.1.1](https://github.com/JasonHK/kobo-ebooks-update-checker/compare/v2.1.0...v2.1.1) (2026-12-30)


### Bug Fixes

* **core:** Cloudflare challenges affecting update checking (fixes [#24](https://github.com/JasonHK/kobo-ebooks-update-checker/issues/24)) ([#26](https://github.com/JasonHK/kobo-ebooks-update-checker/issues/26)) ([8d4b311](https://github.com/JasonHK/kobo-ebooks-update-checker/commit/8d4b311d85805bf1c579640219557af7100068e9))

## [2.1.0](https://github.com/JasonHK/kobo-ebooks-update-checker/compare/v2.0.2...v2.1.0) (2026-10-10)


### Features

* sort the books by the titles ([#15](https://github.com/JasonHK/kobo-ebooks-update-checker/issues/15)) ([40957a0](https://github.com/JasonHK/kobo-ebooks-update-checker/commit/40957a0091a9adff3c86b5441a724afc9cb4cd03))


### Bug Fixes

* missing self-update URLs ([#18](https://github.com/JasonHK/kobo-ebooks-update-checker/issues/18)) ([08c5959](https://github.com/JasonHK/kobo-ebooks-update-checker/commit/08c59591c93908f2fe1356602f2499f99355c397))

## [2.0.2](https://github.com/JasonHK/kobo-ebooks-update-checker/compare/v2.0.1...v2.0.2) (2026-10-01)


### Bug Fixes

* **core:** pre-order books broke the script ([#11](https://github.com/JasonHK/kobo-ebooks-update-checker/issues/11)) ([6d555b4](https://github.com/JasonHK/kobo-ebooks-update-checker/commit/6d555b4c179703d06e1c6483eddf94a35aa1da9f))

## [2.0.1](https://github.com/JasonHK/kobo-ebooks-update-checker/compare/v2.0.0...v2.0.1) (2026-10-01)


### Bug Fixes

* **report:** report not saved in some cases ([#9](https://github.com/JasonHK/kobo-ebooks-update-checker/issues/9)) ([9d9ebe4](https://github.com/JasonHK/kobo-ebooks-update-checker/commit/9d9ebe4300d005c00795f40952ea7c41a5699940))

## [2.0.0](https://github.com/JasonHK/kobo-ebooks-update-checker/compare/v1.8.0...v2.0.0) (2026-09-30)


### ⚠ BREAKING CHANGES

* switch license to GPL-3.0 ([#3](https://github.com/JasonHK/kobo-ebooks-update-checker/issues/3))

### Features

* add bypass reloading to library on second run ([e5cbede](https://github.com/JasonHK/kobo-ebooks-update-checker/commit/e5cbede966fca03b10c918fe831e2fde914d657c))
* add full library update checking ([e5cbede](https://github.com/JasonHK/kobo-ebooks-update-checker/commit/e5cbede966fca03b10c918fe831e2fde914d657c))


### Bug Fixes

* unable to check update on worldwide store ([e5cbede](https://github.com/JasonHK/kobo-ebooks-update-checker/commit/e5cbede966fca03b10c918fe831e2fde914d657c))


### Miscellaneous Chores

* switch license to GPL-3.0 ([#3](https://github.com/JasonHK/kobo-ebooks-update-checker/issues/3)) ([1a4c225](https://github.com/JasonHK/kobo-ebooks-update-checker/commit/1a4c2256bd36ab9cbfd5f882bf481ae429dd6e2f))

## 1.8.0 (2025-09-26)


### Bug Fixes

- Fixed book checking logic error due to website layout changes

## 1.7.3 (2024-04-08)


### Bug Fixes

- Fixed dynamic loading issue

## 1.7.2 (2024-04-03)


### Features

- Updated cursor style

## 1.7.1 (2024-04-03)


### Bug Fixes

- Hotfix

## 1.7.0 (2024-03-23)


### Features

- Now can check updates for archived books

## 1.6.1 (2024-03-14)


### Code Refactoring

- Code clean-up

## 1.6.0 (2024-02-14)


### Features

- Reduce the chance of update checking activities affects the account currently logged-in

## 1.5.5 (2023-12-29)


### Features

- Added error handling for the queue

## 1.5.4 (2023-12-29)


### Code Refactoring

- Tweaked UI

## 1.5.3 (2023-12-29)


### Bug Fixes

- Fixed URL matching issue on some engines

## 1.5.2 (2023-12-29)


### Bug Fixes

- Now the UserScript should support Greasemonkey

## 1.5.1 (2023-12-29)


### Code Refactoring

- Slight change to the dialog

## 1.5.0 (2023-12-29)


### Bug Fixes

- Better message dialog
- Fixed unable to copy outdated books

## 1.4.4 (2023-12-28)


### Features

- Added style-shims for UserScript engines that doesn't support `GM.addStyle`

## 1.4.3 (2023-12-21)


### Code Refactoring

- Refactored codes

## 1.4.2 (2023-12-19)


### Code Refactoring

- Code cleanup

## 1.4.1 (2023-12-19)


### Code Refactoring

- Code cleanup

## 1.4.0 (2023-12-19)


### Features

- Added pop-up when finished checking all books

## 1.3.0 (2023-12-18)


### Features

- Added support to check audiobooks

### Bug Fixes

- Fixed some books cannot fetch the latest product ID

## 1.2.1 (2023-12-18)


### Code Refactoring

- Refactored codes

## 1.2.0 (2023-12-18)


### Features

- Added copy button

### Bug Fixes

- Tweaked styles

## 1.0.1 (2023-12-18)


### Bug Fixes

- Tweaked messages
- Fixed unable to click the status link on smallest grid layout

## 1.0.0 (2023-12-17)


### Features

- Initial release
