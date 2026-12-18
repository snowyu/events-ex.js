[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/register-pipe](../README.md) / snapshotTargets

# Function: snapshotTargets()

> **snapshotTargets**(`pipes`): `Object`[]

Defined in: [src/util/register-pipe.js:67](https://github.com/snowyu/events-ex.js/blob/ab6425664fdb87c93407f72ea5cdc110670857e0/src/util/register-pipe.js#L67)

Snapshot of the live pipe targets for one emit.
A target registered several times is still delivered to only once.

## Parameters

### pipes

`Object`[]

the shared target list

## Returns

`Object`[]

unique targets, in registration order
