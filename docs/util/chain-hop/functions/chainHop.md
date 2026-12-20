[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/chain-hop](../README.md) / chainHop

# Function: chainHop()

> **chainHop**(`fn`, `target`, `args`, `delivered`, `result?`): `any`

Defined in: [src/util/chain-hop.js:84](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/util/chain-hop.js#L84)

Call a hop's method with the chain Set (and the result accumulator, if
any) stashed on the target so a patched target re-forwards within the same
single-delivery context and the target's emit continues the accumulator.

## Parameters

### fn

`Function`

the method resolved on the target

### target

`Object`

the pipe target

### args

`any`

the emit arguments

### delivered

`Set`\<`Object`\>

the chain Set shared by this emit

### result?

`any`

the accumulator accumulated by the chain so far

## Returns

`any`

whatever the target method returns
