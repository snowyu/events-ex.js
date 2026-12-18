import hasListeners from '../has-listeners'

/**
 * Whether emitting `args` to `target` would throw an unhandled 'error'.
 * An 'error' emit reaches a target with no 'error' listener following the
 * standard unhandled-error semantics (throw / rejection).
 *
 * @param {Object} target - the emitter that would receive the event
 * @param {ArrayLike} args - the emit arguments, event name first
 * @returns {boolean}
 */
export default function throwsUnhandledError(target, args) {
	return args[0] === 'error' && !hasListeners(target, 'error')
}
