import {defineProperty} from 'util-ex'

import arrRemove from './array-remove'

const hasOwnProperty = Object.prototype.hasOwnProperty
const getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor

/**
 * Registers e2 as a pipe target of e1 and, if the method `name` on e1 has not
 * been patched yet, patches it with the method built by `createMethod(pipes)`.
 *
 * The target list `__eePipes__` is shared by all pipe variants of an emitter,
 * while "already patched" is tracked per method name in `__eePiped__`, so that
 * e.g. `emit` and `emitAsync` can both be patched independently.
 *
 * @param {Object} e1 - the source emitter
 * @param {Object} e2 - the pipe target appended to the shared target list
 * @param {string} name - the method name on e1 to patch
 * @param {function(Object): function} createMethod - receives the shared target list, returns the patched method
 * @returns {{close: function}} a handle removing one registration of e2; `close` is idempotent
 */
export function registerPipe(e1, e2, name, createMethod) {
	let pipes
	if (hasOwnProperty.call(e1, '__eePipes__')) {
		pipes = e1.__eePipes__
	} else {
		pipes = []
		defineProperty(e1, '__eePipes__', pipes)
	}
	pipes.push(e2)

	let patched = e1.__eePiped__
	if (!patched) {
		patched = {}
		defineProperty(e1, '__eePiped__', patched)
	}
	if (!hasOwnProperty.call(patched, name)) {
		patched[name] = true
		let desc = getOwnPropertyDescriptor(e1, name)
		if (!desc) {
			desc = {}
		} else {
			delete desc.get
			delete desc.set
		}
		desc.value = createMethod(pipes)
		defineProperty(e1, name, desc.value, desc)
	}

	let closed = false
	return {
		close() {
			if (closed) {return}
			closed = true
			arrRemove.call(pipes, e2)
		}
	}
}

/**
 * Snapshot of the live pipe targets for one emit.
 * A target registered several times is still delivered to only once.
 *
 * @param {Array.<Object>} pipes - the shared target list
 * @returns {Array.<Object>} unique targets, in registration order
 */
export function snapshotTargets(pipes) {
	return Array.from(new Set(pipes))
}

export default registerPipe
