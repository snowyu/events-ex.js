[**events-ex**](../../README.md)

***

[events-ex](../../modules.md) / [pipe](../README.md) / pipe

# Function: pipe()

> **pipe**(`e1`, `e2`, ...`args`): `Object`

Defined in: [src/pipe.js:21](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/pipe.js#L21)

Creates a pipeline between two event emitters, so that any events emitted by the first emitter are also emitted by the second emitter.
An 'error' event is only forwarded to targets that cannot throw it back: targets with their own 'error' listener, or with raiseError: false. Targets without an 'error' listener, or with raiseError: true or null, are skipped, so an error handled by the first emitter never makes its emit throw.
Chains: when a target is itself a piped source, the event reaches that source's own pipes too. Every emitter receives the event at most once per emit, whichever path it arrives by.
The result accumulator continues across hops: each target's listeners start from the last non-undefined result accumulated by the chain so far, and `emit` returns that chain result.

## Parameters

### e1

[`EventEmitter`](../../event-emitter/classes/EventEmitter.md)

The first event emitter.

### e2

[`EventEmitter`](../../event-emitter/classes/EventEmitter.md)

The second event emitter.

### args

...`any`[]

## Returns

`Object`

- An object with a `close` method that removes the pipeline between the two event emitters. Each registration is independent: repeated piping of the same pair still delivers each event once, and `close` drops only one registration.

## Throws

- If either of the arguments is not an event emitter object.
