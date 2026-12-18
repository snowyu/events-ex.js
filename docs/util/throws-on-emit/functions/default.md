[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/throws-on-emit](../README.md) / default

# Function: default()

> **default**(`target`, `args`): `boolean`

Defined in: [src/util/throws-on-emit.js:18](https://github.com/snowyu/events-ex.js/blob/ab6425664fdb87c93407f72ea5cdc110670857e0/src/util/throws-on-emit.js#L18)

Whether forwarding an emit of `args` to `target` would throw back at the
source. Mirrors the throw condition of the emit implementation for every
raiseError mode:
- raiseError: true throws in _emit; explicit raiseError: null rethrows in
  emit after dispatch — either mode throws for any 'error' emit;
- an exact 'error' listener (read through the prototype chain) prevents
  the unhandled-error throw of the other modes;
- without a listener, the unhandled 'error' throws unless raiseError: false.
It predicts the emitter's own behavior, not what a listener may throw.

## Parameters

### target

`Object`

the emitter that would receive the event

### args

`ArrayLike`\<`any`\>

the emit arguments, event name first

## Returns

`boolean`
