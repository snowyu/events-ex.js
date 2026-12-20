import {methods} from './wrap-event-emitter'
import registerPipe, {snapshotTargets} from './util/register-pipe'
import {chainHop, takeChain, peekChainResult} from './util/chain-hop'
import throwsOnEmit from './util/throws-on-emit'
import validObject from './util/valid-object'

const emit = methods.emit

/**
 * Creates a pipeline between two event emitters, so that any events emitted by the first emitter are also emitted by the second emitter.
 * An 'error' event is only forwarded to targets that cannot throw it back: targets with their own 'error' listener, or with raiseError: false. Targets without an 'error' listener, or with raiseError: true or null, are skipped, so an error handled by the first emitter never makes its emit throw.
 * Chains: when a target is itself a piped source, the event reaches that source's own pipes too. Every emitter receives the event at most once per emit, whichever path it arrives by.
 * The result accumulator continues across hops: each target's listeners start from the last non-undefined result accumulated by the chain so far, and `emit` returns that chain result.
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
			const delivered = takeChain(this)
			// Peek the seed: with no listeners the inner emit never consumes
			// it, but the chain must still continue.
			const seed = peekChainResult(this)
			const data = snapshotTargets(pipes)
			let chain = emit.apply(this, arguments)
			if (chain === undefined) {chain = seed}
			let emitter
			for (let i = 0; (emitter = data[i]); ++i) {
				if (delivered.has(emitter)) {continue}
				if (throwsOnEmit(emitter, arguments)) {continue}
				delivered.add(emitter)
				const res = chainHop(emitter[name] || emit, emitter, arguments, delivered, chain)
				if (res !== undefined) {chain = res}
			}
			return chain
		}
	})
};

export default pipe
