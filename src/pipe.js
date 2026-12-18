import {methods} from './wrap-event-emitter'
import registerPipe, {snapshotTargets} from './util/register-pipe'
import throwsUnhandledError from './util/throws-unhandled-error'
import validObject from './util/valid-object'

const emit = methods.emit

// The targets already delivered during the current sync emit, threaded
// through nested patched emits so a diamond or cycle delivers only once.
let deliveredTargets = null

/**
 * Creates a pipeline between two event emitters, so that any events emitted by the first emitter are also emitted by the second emitter.
 * An 'error' event is only forwarded to targets that have their own 'error' listener, so an error handled by the first emitter cannot make its emit throw.
 * Chains: when a target is itself a piped source, the event reaches that source's own pipes too. Every emitter receives the event at most once per emit, whichever path it arrives by.
 *
 * @param {import('./event-emitter').EventEmitter} e1 - The first event emitter.
 * @param {import('./event-emitter').EventEmitter} e2 - The second event emitter.
 * @param {string} [name='emit'] - The name of the event to pipe (defaults to 'emit').
 * @returns {Object} - An object with a `close` method that removes the pipeline between the two event emitters. Each registration is independent: repeated piping of the same pair still delivers each event once, and `close` drops only one registration.
 * @throws {TypeError} - If either of the arguments is not an event emitter object.
 */
export function pipe(e1, e2/* , name */) {
	(validObject(e1) && validObject(e2))
	let name = arguments[2]
	if (name === undefined) {name = 'emit'}

	return registerPipe(e1, e2, name, function (pipes) {
		return function () {
			const data = snapshotTargets(pipes)
			emit.apply(this, arguments)
			const outer = deliveredTargets
			const delivered = outer || new Set([this])
			deliveredTargets = delivered
			try {
				let emitter
				for (let i = 0; (emitter = data[i]); ++i) {
					if (delivered.has(emitter)) {continue}
					if (throwsUnhandledError(emitter, arguments)) {continue}
					delivered.add(emitter)
					const fn = emitter[name] || emit
					fn.apply(emitter, arguments)
				}
			} finally {
				deliveredTargets = outer
			}
		}
	})
};

export default pipe
