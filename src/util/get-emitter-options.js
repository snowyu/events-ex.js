/**
 * Merge an emitter's instance options (setEmitterOptions) with its runtime
 * options (configure). Runtime options take precedence. Both are read
 * through the prototype chain, matching how emit and emitAsync read them.
 *
 * @param {Object} emitter - the emitter whose options are resolved
 * @returns {Object} the merged options
 */
export default function getEmitterOptions(emitter) {
	return Object.assign({}, emitter._emitterOptions, emitter._eeRuntimeOptions)
}
