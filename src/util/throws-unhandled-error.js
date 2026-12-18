/**
 * Whether emitting `args` to `target` would throw an unhandled 'error'.
 * Mirrors the lookup and the throw condition of the emit implementation
 * (`target._events` is read through the prototype chain, and only an
 * exact 'error' listener prevents the unhandled-error throw).
 *
 * @param {Object} target - the emitter that would receive the event
 * @param {ArrayLike} args - the emit arguments, event name first
 * @returns {boolean}
 */
export default function throwsUnhandledError(target, args) {
	if (args[0] !== 'error') {return false}
	const events = target._events
	return !(events && events['error'])
}
