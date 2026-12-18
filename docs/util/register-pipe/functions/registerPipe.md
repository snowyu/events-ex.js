[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/register-pipe](../README.md) / registerPipe

# Function: registerPipe()

> **registerPipe**(`e1`, `e2`, `name`, `createMethod`): `object`

Defined in: [src/util/register-pipe.js:22](https://github.com/snowyu/events-ex.js/blob/ab6425664fdb87c93407f72ea5cdc110670857e0/src/util/register-pipe.js#L22)

Registers e2 as a pipe target of e1 and, if the method `name` on e1 has not
been patched yet, patches it with the method built by `createMethod(pipes)`.

The target list `__eePipes__` is shared by all pipe variants of an emitter,
while "already patched" is tracked per method name in `__eePiped__`, so that
e.g. `emit` and `emitAsync` can both be patched independently.

## Parameters

### e1

`Object`

the source emitter

### e2

`Object`

the pipe target appended to the shared target list

### name

`string`

the method name on e1 to patch

### createMethod

(`arg0`) => `Function`

receives the shared target list, returns the patched method

## Returns

`object`

a handle removing one registration of e2; `close` is idempotent

### close

> **close**: `Function`
