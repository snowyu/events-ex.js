[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/chain-hop](../README.md) / peekChainResult

# Function: peekChainResult()

> **peekChainResult**(`emitter`): `any`

Defined in: [src/util/chain-hop.js:51](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/util/chain-hop.js#L51)

Read the result accumulator stashed for the in-flight emit without
consuming it: the patched pipe-source wrapper peeks it to continue its
own chain, while the inner emit's takeChainResult still consumes it.

## Parameters

### emitter

`Object`

the emitter the emit is running on

## Returns

`any`

the accumulator carried by this emit's chain
