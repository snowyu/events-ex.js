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
 * Call a hop's method with the chain Set stashed on the target so a patched
 * target re-forwards within the same single-delivery context.
 *
 * @param {function} fn - the method resolved on the target
 * @param {Object} target - the pipe target
 * @param {Arguments|Array} args - the emit arguments
 * @param {Set.<Object>} delivered - the chain Set shared by this emit
 * @returns {*} whatever the target method returns
 */
export function chainHop(fn, target, args, delivered) {
	target[CHAIN] = delivered
	try {
		return fn.apply(target, args)
	} finally {
		target[CHAIN] = undefined
	}
}
