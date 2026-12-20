[**events-ex**](../../README.md)

***

[events-ex](../../modules.md) / [continue-emit](../README.md) / continueEmitAsync

# Function: continueEmitAsync()

> **continueEmitAsync**(`target`, `event`, ...`args`): `Promise`\<`any`\>

Defined in: [src/continue-emit.js:36](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/continue-emit.js#L36)

The async counterpart of `continueEmit`.

## Parameters

### target

[`EventEmitter`](../../event-emitter/classes/EventEmitter.md)

The emitter to forward to.

### event

[`Event`](../../event/classes/Event.md)

The in-flight event, i.e. `this` inside a listener.

### args

...`any`[]

The event type followed by any number of arguments for the target's emitAsync.

## Returns

`Promise`\<`any`\>

A promise resolving with the target's emitAsync result.

## Throws

If the target is not an object or has no callable emitAsync.
