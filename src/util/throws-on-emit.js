import getEmitterOptions from './get-emitter-options'

/**
 * Whether forwarding an emit of `args` to `target` would throw back at the
 * source. Mirrors the throw condition of the emit implementation for every
 * raiseError mode:
 * - raiseError: true throws in _emit; explicit raiseError: null rethrows in
 *   emit after dispatch — either mode throws for any 'error' emit;
 * - an exact 'error' listener (read through the prototype chain) prevents
 *   the unhandled-error throw of the other modes;
 * - without a listener, the unhandled 'error' throws unless raiseError: false.
 * It predicts the emitter's own behavior, not what a listener may throw.
 *
 * @param {Object} target - the emitter that would receive the event
 * @param {ArrayLike} args - the emit arguments, event name first
 * @returns {boolean}
 */
export default function throwsOnEmit(target, args) {
	if (args[0] !== 'error') {return false}
	const mode = getEmitterOptions(target).raiseError
	if (mode === true || mode === null) {return true}
	const events = target._events
	if (events && events['error']) {return false}
	return mode !== false
}
