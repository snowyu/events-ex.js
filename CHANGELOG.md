# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [2.6.0](https://github.com///compare/v2.5.1...v2.6.0) (2026-12-20)

### Features

* **chain:** continue the result accumulator across emitter hops ([a3da76a](https://github.com///commit/a3da76aad8c1e9b1daab2106576f392a49ce123a)), closes [#6](https://github.com///issues/6)

## [2.5.1](https://github.com///compare/v2.5.0...v2.5.1) (2026-12-18)

### Bug Fixes

* **hooks:** repair dead pre-commit configuration ([fecdb41](https://github.com///commit/fecdb4152768e4697c26c3be2f9de401579ccb75))
* **package:** whitelist published files, drop .npmignore ([d2f4c6e](https://github.com///commit/d2f4c6e5509d1ea5cbab677db2b2482824260b03))
* **pipe:** chain sync pipes through the target's own emit ([8a74388](https://github.com///commit/8a74388bb4cb8171bd8e96ce84e315e6dc286672)), closes [#4](https://github.com///issues/4)
* **pipe:** deliver each event once per target on repeated registration ([29e9d4e](https://github.com///commit/29e9d4ea17c968f0e7ea3faf6b0b846671582241)), closes [#3](https://github.com///issues/3), references [#1](https://github.com///issues/1)
* **pipe:** guard method patching per name so pipe and pipeAsync coexist ([7df5be8](https://github.com///commit/7df5be84b7ba44c4bd439094bac3f5037906199f)), closes [#1](https://github.com///issues/1)
* **pipe:** make handle close idempotent ([73aee54](https://github.com///commit/73aee54ab10fbaee33eecb89d8570adc6a6d5447))
* **pipe:** make the error hop guard mirror every raiseError mode ([f02fd8e](https://github.com///commit/f02fd8e9282ca683b97dccbb3aa16c0eace1bc89))
* **pipe:** mirror emit's listener lookup in the error hop guard ([66db71f](https://github.com///commit/66db71fc62cd4e7b902ef62780d31ace0e0b7e14))
* **pipe:** share one chain context across sync and async hops ([535554e](https://github.com///commit/535554eb345567439d92c965cb314250af7e2140)), closes [#5](https://github.com///issues/5)
* **pipe:** skip error hops to targets in explicit null raiseError mode ([fcade10](https://github.com///commit/fcade1046bdc59c5d0a83a69cd1bec0cfcc324ed))
* **pipe:** skip the error hop to targets without an error listener ([59c008e](https://github.com///commit/59c008e297bb0fe3101f0946db0452add512dcc9)), closes [#2](https://github.com///issues/2)

## [2.5.0](https://github.com/snowyu/events-ex.js/compare/v2.4.3...v2.5.0) (2026-07-14)


### Features

* add frozen emission config (evt.config) to Event object ([dfafa62](https://github.com/snowyu/events-ex.js/commit/dfafa626c9ca8a0c4a512183ccc8e07750acda01))

## [2.4.3](https://github.com/snowyu/events-ex.js/compare/v2.4.2...v2.4.3) (2026-07-08)

## [2.4.2](https://github.com/snowyu/events-ex.js/compare/v2.4.1...v2.4.2) (2026-07-07)


### Bug Fixes

* adjust import path with "./" ([09153cb](https://github.com/snowyu/events-ex.js/commit/09153cb38a5d0a29315e70b177c68ffbc7de4c07))

## [2.4.1](https://github.com/snowyu/events-ex.js/compare/v2.4.0...v2.4.1) (2026-07-07)


### Bug Fixes

* should import defineProperty from root entry ([4b0e5c2](https://github.com/snowyu/events-ex.js/commit/4b0e5c2237202c2cc8b9e9244905d2c668799451))

## [2.4.0](https://github.com/snowyu/events-ex.js/compare/v2.3.1...v2.4.0) (2026-07-07)


### Features

* add AbortSignal support for async event emission ([ca3e851](https://github.com/snowyu/events-ex.js/commit/ca3e8519ec6c87de8e0ab0ef824b63b2abb1d391))
* add oncePromise to convert event into Promise ([fe80487](https://github.com/snowyu/events-ex.js/commit/fe8048727b78365569cedc7d4aa9b71bfb01d715))
* add raiseError option for error handling control ([d26b490](https://github.com/snowyu/events-ex.js/commit/d26b4907a6217095b9de61e0f698145fe9e2b7c6))
* update esm support ([d26bdae](https://github.com/snowyu/events-ex.js/commit/d26bdae527dff2296ff52d0d7b94d37c9f694683))


### Bug Fixes

* **build:** strictly mjs import and chagnes ([1738d9b](https://github.com/snowyu/events-ex.js/commit/1738d9bce8d1eae4826213336afe3c0c8e5fa482))
* emitAsync error-in-error propagation and error re-emission ([94f2e0f](https://github.com/snowyu/events-ex.js/commit/94f2e0f8f24029fcbc1455eee2a0f0fe299f10de))
* **pipe-async:** default resultMode to 'last' to align with emitAsync ([a54de61](https://github.com/snowyu/events-ex.js/commit/a54de6103fb895e9096c764ea481fcc03e62f7aa))
* prevent infinite recursion when error listener throws ([a52cebb](https://github.com/snowyu/events-ex.js/commit/a52cebb0771acddb2940a8e4d8868b4e0e5d7b04))

## [2.3.1](https://github.com/snowyu/events-ex.js/compare/v2.3.0...v2.3.1) (2026-04-17)


### Performance

* minor optimition for index ([f6c4415](https://github.com/snowyu/events-ex.js/commit/f6c44157ffda17957fad5ad2e0aedbb8ec521be7))

## [2.3.0](https://github.com/snowyu/events-ex.js/compare/v2.2.0...v2.3.0) (2026-04-17)


### Features

* support special index values 'first' and 'last' for listener ordering ([53cfb5b](https://github.com/snowyu/events-ex.js/commit/53cfb5bb3f7229cb549e99d410c0d6d39665eb0a))

## [2.3.0](https://github.com/snowyu/events-ex.js/compare/v2.2.0...v2.3.0) (2025-05-15)

### Features

* **index:** support special index values 'first' and 'last' in on/once methods to maintain regional ordering.

## [2.2.0](https://github.com/snowyu/events-ex.js/compare/v2.1.1...v2.2.0) (2026-03-10)


### Features

* enhance async event emission with parallel execution and result aggregation ([888e944](https://github.com/snowyu/events-ex.js/commit/888e944ce02d1b10248a710712048a8ee0216928))

## [2.1.1](https://github.com/snowyu/events-ex.js/compare/v2.1.0...v2.1.1) (2025-10-24)


### Bug Fixes

* **ts:** forget to add removeListener declaration ([9c254b2](https://github.com/snowyu/events-ex.js/commit/9c254b2e1f1ab5e437c0099f002776a49e976c5b))

## [2.1.0](https://github.com/snowyu/events-ex.js/compare/v2.0.1...v2.1.0) (2025-06-09)


### Features

* add optional index argument to on/off funcs ([0b91827](https://github.com/snowyu/events-ex.js/commit/0b91827e05cb252edf645820db74fd36496ed56d))

## [2.0.1](https://github.com/snowyu/events-ex.js/compare/v2.0.0...v2.0.1) (2025-03-08)


### Refactor

* hasListeners for performance ([3e49967](https://github.com/snowyu/events-ex.js/commit/3e49967296cb1d75291091f82232212d5f63af78))

## [2.0.0](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.15...v2.0.0) (2024-08-29)

## [2.0.0-alpha.15](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.14...v2.0.0-alpha.15) (2024-04-05)


### Bug Fixes

* **ts:** add typescript declaration for RegExp to listen ([ccda83d](https://github.com/snowyu/events-ex.js/commit/ccda83d9385b9dc16382fce7d0d9f9d0ebe275ed))

## [2.0.0-alpha.14](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.13...v2.0.0-alpha.14) (2024-03-29)


### Refactor

* extract the isRegExpStr and toRegExp to util-ex ([706994b](https://github.com/snowyu/events-ex.js/commit/706994b76036cbaf4650b12dde673508d8d74c5d))

## [2.0.0-alpha.13](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.12...v2.0.0-alpha.13) (2024-03-28)


### Bug Fixes

* can not emit if no any listeners ([ca80c32](https://github.com/snowyu/events-ex.js/commit/ca80c329a02c8408320acf9134f00b6121f39287))

## [2.0.0-alpha.12](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.11...v2.0.0-alpha.12) (2024-03-28)


### Features

* add regexp to match events for on/off ([a6fe84d](https://github.com/snowyu/events-ex.js/commit/a6fe84d582a17f95717359a5bd88d4cfed2ddb22))

## [2.0.0-alpha.11](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.10...v2.0.0-alpha.11) (2024-03-27)


### Features

* do not remove the _events for keep reference and EventEmitter add _events after creating ([ccd8835](https://github.com/snowyu/events-ex.js/commit/ccd88358763587884cdde64be723b0655b083bc1))

## [2.0.0-alpha.10](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.9...v2.0.0-alpha.10) (2024-03-26)


### Bug Fixes

* ts decalation error ([76f449a](https://github.com/snowyu/events-ex.js/commit/76f449a21a88ac2762b3e63ef05133a72d0560f8))

## [2.0.0-alpha.9](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.8...v2.0.0-alpha.9) (2024-03-26)


### Features

* add type(event) to Event(this) for listener ([42b35e7](https://github.com/snowyu/events-ex.js/commit/42b35e75bf224b79d3b967469a7beb4f5aa120d1))

## [2.0.0-alpha.8](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.7...v2.0.0-alpha.8) (2024-03-20)


### Features

* add eventName to the notify error event ([da3be72](https://github.com/snowyu/events-ex.js/commit/da3be7238689da19589e4d3a104d57b749d8a771))

## [2.0.0-alpha.7](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.6...v2.0.0-alpha.7) (2024-03-20)


### Features

* The listener throw error should not broke the notification, but it will emit error after notification. ([7dce4f6](https://github.com/snowyu/events-ex.js/commit/7dce4f68c516a0169fa4f64f3a5c5277f0c2b743))

## [2.0.0-alpha.6](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.5...v2.0.0-alpha.6) (2024-03-15)

## [2.0.0-alpha.5](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.4...v2.0.0-alpha.5) (2024-03-15)


### Bug Fixes

* webpack5 Module parse failed: 'import' and 'export' may appear only with 'sourceType: module' ([943ef69](https://github.com/snowyu/events-ex.js/commit/943ef69c20b42687dd4dd6276a808b88a063ea63))

## [2.0.0-alpha.4](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.3...v2.0.0-alpha.4) (2023-12-31)


### Bug Fixes

* add message parameter to Error object if exists ([8b7be69](https://github.com/snowyu/events-ex.js/commit/8b7be691a7ede7772d4150ae24aafe6e2d901ad4))

## [2.0.0-alpha.3](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.2...v2.0.0-alpha.3) (2023-08-27)


### Features

* add ABORT state constant ([a8b3710](https://github.com/snowyu/events-ex.js/commit/a8b3710ae7f1695263ed0bd9036db31831ed9ae0))

## [2.0.0-alpha.2](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.1...v2.0.0-alpha.2) (2023-06-13)


### ⚠ BREAKING CHANGES

* rename src/event-emitter to src/wrap-event-emitter and extract EventEmitter from index to event-emitter

### Bug Fixes

* **ts:** EventEmitter not found ([9a74862](https://github.com/snowyu/events-ex.js/commit/9a748624e00417f6d7f72ea7c297650e10895d19))


### Refactor

* rename src/event-emitter to src/wrap-event-emitter and extract EventEmitter from index to event-emitter ([f06f39f](https://github.com/snowyu/events-ex.js/commit/f06f39fb809006f5e098e31bb23870fff39ec5c8))

## [2.0.0-alpha.1](https://github.com/snowyu/events-ex.js/compare/v2.0.0-alpha.0...v2.0.0-alpha.1) (2023-06-13)


### ⚠ BREAKING CHANGES

* remove deprecated files

### Refactor

* remove deprecated files ([d733a5c](https://github.com/snowyu/events-ex.js/commit/d733a5c6a6c554739ecbcb653996f1e546579fa4))

## [2.0.0-alpha.0](https://github.com/snowyu/events-ex.js/compare/v1.1.7...v2.0.0-alpha.0) (2023-05-25)


### Features

* Add emitAsync supports ([c5a52e9](https://github.com/snowyu/events-ex.js/commit/c5a52e93e707b3f9f62b2d39eeb1e4870c0af185))
* Add emitAsync supports ([97d44df](https://github.com/snowyu/events-ex.js/commit/97d44dfb5b2d5cda34848aaff4ea94c5af67b8f6))
* **util:** extract util functions to here ([5bedb98](https://github.com/snowyu/events-ex.js/commit/5bedb98486dfa50c09f51d0fc669beb43b39c3b6))


### Refactor

* **benchmark:** use esm instead of commonjs ([366039e](https://github.com/snowyu/events-ex.js/commit/366039e9ddb8723db8d8a8257436f34af0a8ece8))
* change exported name to wrapEventEmitter ([b0be8e7](https://github.com/snowyu/events-ex.js/commit/b0be8e72826fa189d03831c747367cfd8b8a6f78))
* **consts:** change export name to states ([bf5c926](https://github.com/snowyu/events-ex.js/commit/bf5c9268ae29956d7281b4a1fc101952ef81896a))
* **test:** use mocha instead of tad ([74261eb](https://github.com/snowyu/events-ex.js/commit/74261ebf632274eed90796d84c8f2df3352e62fb))
* use esm instead of commonjs ([b1f55dc](https://github.com/snowyu/events-ex.js/commit/b1f55dcd15d6e91ec639baa022de68ae874bf109))
