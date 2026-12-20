[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/register-pipe](../README.md) / snapshotTargets

# Function: snapshotTargets()

> **snapshotTargets**(`pipes`): `Object`[]

Defined in: [src/util/register-pipe.js:67](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/util/register-pipe.js#L67)

Snapshot of the live pipe targets for one emit.
A target registered several times is still delivered to only once.

## Parameters

### pipes

`Object`[]

the shared target list

## Returns

`Object`[]

unique targets, in registration order
