[**events-ex**](../../../README.md)

***

[events-ex](../../../modules.md) / [util/chain-hop](../README.md) / CHAIN

# Variable: CHAIN

> `const` **CHAIN**: *typeof* `CHAIN`

Defined in: [src/util/chain-hop.js:15](https://github.com/snowyu/events-ex.js/blob/ab6425664fdb87c93407f72ea5cdc110670857e0/src/util/chain-hop.js#L15)

Shared chain context for piped emits.

Each emit carries the Set of emitters it has already delivered to, so one
emit reaches every emitter in the pipe graph at most once, whichever path
the event arrives by, and cycles terminate. A hop stashes the Set on its
target immediately before calling the target's method; the target's own
patched method takes (and clears) it at entry, before running any listener
and before any await. The stash-to-consume window contains no suspension
point, so concurrent emits can never read each other's context.
The key is a registry Symbol so the handoff survives an app holding more
than one copy of the library, matching the plain string keys of the pipe
registrations themselves.
