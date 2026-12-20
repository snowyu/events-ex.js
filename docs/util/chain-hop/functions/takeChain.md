[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/chain-hop](../README.md) / takeChain

# Function: takeChain()

> **takeChain**(`emitter`): `Set`\<`Object`\>

Defined in: [src/util/chain-hop.js:34](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/util/chain-hop.js#L34)

Take the chain Set stashed by a forwarding hop, clearing the stash, or
start a fresh one owned by the emitter when the emit was called directly.
Call as the first statement of a patched method, before any listener runs
and before any await.

## Parameters

### emitter

`Object`

the emitter the emit is running on

## Returns

`Set`\<`Object`\>

the emitters already delivered during this emit
