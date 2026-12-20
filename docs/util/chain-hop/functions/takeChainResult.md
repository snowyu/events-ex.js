[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/chain-hop](../README.md) / takeChainResult

# Function: takeChainResult()

> **takeChainResult**(`emitter`): `any`

Defined in: [src/util/chain-hop.js:64](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/util/chain-hop.js#L64)

Take the result accumulator stashed by a forwarding hop, clearing the
stash, or return undefined when the emit was called directly. Call as part
of a method's synchronous prologue, before any listener runs and before any
await, so concurrent emits can never read each other's context.

## Parameters

### emitter

`Object`

the emitter the emit is running on

## Returns

`any`

the accumulator carried by this emit's chain
