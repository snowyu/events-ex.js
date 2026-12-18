[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/get-emitter-options](../README.md) / default

# Function: default()

> **default**(`emitter`): `Object`

Defined in: [src/util/get-emitter-options.js:9](https://github.com/snowyu/events-ex.js/blob/ab6425664fdb87c93407f72ea5cdc110670857e0/src/util/get-emitter-options.js#L9)

Merge an emitter's instance options (setEmitterOptions) with its runtime
options (configure). Runtime options take precedence. Both are read
through the prototype chain, matching how emit and emitAsync read them.

## Parameters

### emitter

`Object`

the emitter whose options are resolved

## Returns

`Object`

the merged options
