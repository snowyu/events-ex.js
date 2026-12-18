[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/chain-hop](../README.md) / chainHop

# Function: chainHop()

> **chainHop**(`fn`, `target`, `args`, `delivered`): `any`

Defined in: [src/util/chain-hop.js:45](https://github.com/snowyu/events-ex.js/blob/ab6425664fdb87c93407f72ea5cdc110670857e0/src/util/chain-hop.js#L45)

Call a hop's method with the chain Set stashed on the target so a patched
target re-forwards within the same single-delivery context.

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

## Returns

`any`

whatever the target method returns
