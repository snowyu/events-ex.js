/**
 * Shared chain context for piped emits.
 *
 * Each emit carries the Set of emitters it has already delivered to, so one
 * emit reaches every emitter in the pipe graph at most once, whichever path
 * the event arrives by, and cycles terminate. A hop stashes the Set on its
 * target immediately before calling the target's method; the target's own
 * patched method takes (and clears) it at entry, before running any listener
 * and before any await. The stash-to-consume window contains no suspension
 * point, so concurrent emits can never read each other's context.
 * The key is a registry Symbol so the handoff survives an app holding more
 * than one copy of the library, matching the plain string keys of the pipe
 * registrations themselves.
 */
export const CHAIN = Symbol.for('events-ex.chain')

/**
 * Companion key carrying the result accumulator of the in-flight emit, so a
 * forwarded emit continues the source chain instead of starting a blank one.
 * Kept separate from CHAIN so an older copy of the library (which ignores
 * unknown keys) keeps working over the same hop.
 */
export const CHAIN_RESULT = Symbol.for('events-ex.chain.result')

/**
 * Take the chain Set stashed by a forwarding hop, clearing the stash, or
 * start a fresh one owned by the emitter when the emit was called directly.
 * Call as the first statement of a patched method, before any listener runs
 * and before any await.
 *
 * @param {Object} emitter - the emitter the emit is running on
 * @returns {Set.<Object>} the emitters already delivered during this emit
 */
export function takeChain(emitter) {
	const delivered = emitter[CHAIN]
	if (delivered !== undefined) {
		emitter[CHAIN] = undefined
		return delivered
	}
	return new Set([emitter])
}

/**
 * Read the result accumulator stashed for the in-flight emit without
 * consuming it: the patched pipe-source wrapper peeks it to continue its
 * own chain, while the inner emit's takeChainResult still consumes it.
 *
 * @param {Object} emitter - the emitter the emit is running on
 * @returns {*|undefined} the accumulator carried by this emit's chain
 */
export function peekChainResult(emitter) {
	return emitter[CHAIN_RESULT]
}

/**
 * Take the result accumulator stashed by a forwarding hop, clearing the
 * stash, or return undefined when the emit was called directly. Call as part
 * of a method's synchronous prologue, before any listener runs and before any
 * await, so concurrent emits can never read each other's context.
 *
 * @param {Object} emitter - the emitter the emit is running on
 * @returns {*|undefined} the accumulator carried by this emit's chain
 */
export function takeChainResult(emitter) {
	const seed = emitter[CHAIN_RESULT]
	if (seed !== undefined) {
		emitter[CHAIN_RESULT] = undefined
	}
	return seed
}

/**
 * Call a hop's method with the chain Set (and the result accumulator, if
 * any) stashed on the target so a patched target re-forwards within the same
 * single-delivery context and the target's emit continues the accumulator.
 *
 * @param {function} fn - the method resolved on the target
 * @param {Object} target - the pipe target
 * @param {Arguments|Array} args - the emit arguments
 * @param {Set.<Object>} delivered - the chain Set shared by this emit
 * @param {*} [result] - the accumulator accumulated by the chain so far
 * @returns {*} whatever the target method returns
 */
export function chainHop(fn, target, args, delivered, result) {
	target[CHAIN] = delivered
	if (result !== undefined) {
		target[CHAIN_RESULT] = result
	}
	try {
		return fn.apply(target, args)
	} finally {
		target[CHAIN] = undefined
		target[CHAIN_RESULT] = undefined
	}
}
