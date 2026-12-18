[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/chain-hop](../README.md) / takeChain

# Function: takeChain()

> **takeChain**(`emitter`): `Set`\<`Object`\>

Defined in: [src/util/chain-hop.js:26](https://github.com/snowyu/events-ex.js/blob/ab6425664fdb87c93407f72ea5cdc110670857e0/src/util/chain-hop.js#L26)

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
