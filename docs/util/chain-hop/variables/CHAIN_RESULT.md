[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/chain-hop](../README.md) / CHAIN\_RESULT

# Variable: CHAIN\_RESULT

> `const` **CHAIN\_RESULT**: *typeof* `CHAIN_RESULT`

Defined in: [src/util/chain-hop.js:23](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/util/chain-hop.js#L23)

Companion key carrying the result accumulator of the in-flight emit, so a
forwarded emit continues the source chain instead of starting a blank one.
Kept separate from CHAIN so an older copy of the library (which ignores
unknown keys) keeps working over the same hop.
