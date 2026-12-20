import {chainHop} from './util/chain-hop'
import validCallable from './util/valid-callable'
import validObject from './util/valid-object'

function hop(target, event, emitName, args) {
  validObject(target)
  return chainHop(validCallable(target[emitName]), target, args, new Set([event.target]), event.result)
}

/**
 * Emits an event on another emitter as a continuation of the current event's
 * result chain: the target's listeners start from the current event's
 * accumulated `result` (the listener's `this`), and the current emitter is
 * marked delivered so a pipe back to it cannot loop.
 * This is the supported primitive for hand-rolled forwarding across emitters.
 *
 * @param {import('./event-emitter').EventEmitter} target - The emitter to forward to.
 * @param {import('./event').Event} event - The in-flight event, i.e. `this` inside a listener.
 * @param {...*} args - The event type followed by any number of arguments for the target's emit.
 * @returns {*} The target's emit result.
 * @throws {TypeError} If the target is not an object or has no callable emit.
 */
export function continueEmit(target, event, ...args) {
  return hop(target, event, 'emit', args)
}

/**
 * The async counterpart of `continueEmit`.
 *
 * @param {import('./event-emitter').EventEmitter} target - The emitter to forward to.
 * @param {import('./event').Event} event - The in-flight event, i.e. `this` inside a listener.
 * @param {...*} args - The event type followed by any number of arguments for the target's emitAsync.
 * @returns {Promise<*>} A promise resolving with the target's emitAsync result.
 * @throws {TypeError} If the target is not an object or has no callable emitAsync.
 */
export function continueEmitAsync(target, event, ...args) {
  return hop(target, event, 'emitAsync', args)
}
