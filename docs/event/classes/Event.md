[**events-ex**](../../README.md)

***

[events-ex](../../modules.md) / [event](../README.md) / Event

# Class: Event

Defined in: [src/event.js:11](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/event.js#L11)

Creates a new Event object instance that contains information about the event, such as the target element and the return value of the event.

## Classdesc

Event Object that contains information about the event, such as the target element and the return value of the event.

## Param

Who trigger the event

## Param

The event type name

## Param

The emission configuration options

## Param

Initial accumulator applied before any listener runs, used when this emit continues a piped chain

## Constructors

### Constructor

> **new Event**(`target`, `type`, `opts?`, `result?`): `Event`

Defined in: [src/event.js:11](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/event.js#L11)

Creates a new Event object instance that contains information about the event, such as the target element and the return value of the event.

#### Parameters

##### target

[`EventEmitter`](../../event-emitter/classes/EventEmitter.md)

Who trigger the event

##### type

`string`

The event type name

##### opts?

`Object`

The emission configuration options

##### result?

`any`

Initial accumulator applied before any listener runs, used when this emit continues a piped chain

#### Returns

`Event`

- The new Event instance.

#### Classdesc

Event Object that contains information about the event, such as the target element and the return value of the event.

## Properties

### aborted

> **aborted**: `boolean` \| `undefined`

Defined in: [src/event.js:45](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/event.js#L45)

Whether the event emission was aborted via AbortSignal.

***

### config

> **config**: `Readonly`\<`Object`\> \| `undefined`

Defined in: [src/event.js:78](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/event.js#L78)

***

### resolved

> **resolved**: `boolean` \| `undefined`

Defined in: [src/event.js:51](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/event.js#L51)

Whether a result has been resolved (for 'first' result mode)

***

### result

> **result**: `any`

Defined in: [src/event.js:58](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/event.js#L58)

Keep your event result here if any.
Seeded with the accumulator when the emit continues a piped chain.

***

### stopped

> **stopped**: `boolean` \| `undefined`

Defined in: [src/event.js:39](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/event.js#L39)

Whether stop the bubbling event

***

### target

> **target**: `Object` \| `undefined`

Defined in: [src/event.js:33](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/event.js#L33)

Who trigger the event

***

### type

> **type**: `string` \| `undefined`

Defined in: [src/event.js:67](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/event.js#L67)

The type of the event.

## Methods

### end()

> **end**(): `any`

Defined in: [src/event.js:87](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/event.js#L87)

Ends the event and returns the result.

#### Returns

`any`

The result of the event.

***

### init()

> **init**(`target`, `type`, `opts?`, `result?`): `void`

Defined in: [src/event.js:27](https://github.com/snowyu/events-ex.js/blob/62f34de1a33c245a43e7dd4bbf4f642a07350eed/src/event.js#L27)

Initializes the event with the target object.

#### Parameters

##### target

[`EventEmitter`](../../event-emitter/classes/EventEmitter.md)

The target object for the event.

##### type

`string`

The event type name.

##### opts?

`Object`

The emission configuration options (asyncMode, resultMode, signal, raiseError, etc.).
  Stored as a frozen object on `this.config` for listener introspection.

##### result?

`any`

Initial accumulator for a continued chain; under resultMode 'first' it also marks the event resolved so no listener can overwrite the winner.

#### Returns

`void`
