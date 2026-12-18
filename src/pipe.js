import {methods} from './wrap-event-emitter'
import registerPipe, {snapshotTargets} from './util/register-pipe'
import throwsUnhandledError from './util/throws-unhandled-error'
import validObject from './util/valid-object'

const emit = methods.emit

/**
 * Creates a pipeline between two event emitters, so that any events emitted by the first emitter are also emitted by the second emitter.
 * An 'error' event is only forwarded to targets that have their own 'error' listener, so an error handled by the first emitter cannot make its emit throw.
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
			let emitter
			for (let i = 0; (emitter = data[i]); ++i) {
				if (throwsUnhandledError(emitter, arguments)) {continue}
				emit.apply(emitter, arguments)
			}
		}
	})
};

export default pipe
