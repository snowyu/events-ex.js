[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/get-emitter-options](../README.md) / default

# Function: default()

> **default**(`emitter`): `Object`

Defined in: [src/util/get-emitter-options.js:9](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/util/get-emitter-options.js#L9)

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
