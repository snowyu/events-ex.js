[**events-ex**](../../README.md)

***

[events-ex](../../modules.md) / [continue-emit](../README.md) / continueEmit

# Function: continueEmit()

> **continueEmit**(`target`, `event`, ...`args`): `any`

Defined in: [src/continue-emit.js:23](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/continue-emit.js#L23)

Emits an event on another emitter as a continuation of the current event's
result chain: the target's listeners start from the current event's
accumulated `result` (the listener's `this`), and the current emitter is
marked delivered so a pipe back to it cannot loop.
This is the supported primitive for hand-rolled forwarding across emitters.

## Parameters

### target

[`EventEmitter`](../../event-emitter/classes/EventEmitter.md)

The emitter to forward to.

### event

[`Event`](../../event/classes/Event.md)

The in-flight event, i.e. `this` inside a listener.

### args

...`any`[]

The event type followed by any number of arguments for the target's emit.

## Returns

`any`

The target's emit result.

## Throws

If the target is not an object or has no callable emit.
