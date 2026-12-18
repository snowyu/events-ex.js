import {methods} from './wrap-event-emitter'
import registerPipe, {snapshotTargets} from './util/register-pipe'
import {chainHop, takeChain} from './util/chain-hop'
import throwsOnEmit from './util/throws-on-emit'
import validObject from './util/valid-object'

const emit = methods.emitAsync

/**
 * Creates a pipeline between two event emitters, so that any events emitted by the first emitter are also emitted by the second emitter.
 * An 'error' event is only forwarded to targets that cannot throw it back: targets with their own 'error' listener, or with raiseError: false. Targets without an 'error' listener, or with raiseError: true or null, are skipped, so an error handled by the first emitter never makes its emitAsync reject.
 * Chains: when a target is itself a piped source, the event reaches that source's own pipes too. Every emitter receives the event at most once per emit, whichever path it arrives by, and cycles terminate.
 *
 * @param {import('./event-emitter').EventEmitter} e1 - The first event emitter.
 * @param {import('./event-emitter').EventEmitter} e2 - The second event emitter.
 * @param {string} [name='emitAsync'] - The name of the event to pipe (defaults to 'emitAsync').
 * @param {Object} [options] - Configuration for the pipeline.
 * @param {string} [options.asyncMode='serial'] - The mode of propagation ('serial' or 'parallel').
 * @param {string} [options.resultMode='last'] - Strategy for aggregating results from the pipe chain ('last', 'first', 'collect').
 * @param {AbortSignal} [options.signal] - An AbortSignal to cancel forwarding to remaining pipe targets (serial mode only).
 *   Can also be set on the source emitter via `configure({ signal })`.
 * @returns {Object} - An object with a `close` method that removes the pipeline between the two event emitters. Each registration is independent: repeated piping of the same pair still delivers each event once, and `close` drops only one registration.
 * @throws {TypeError} - If either of the arguments is not an event emitter object.
 */
export function pipeAsync(e1, e2/* , name, options */) {
  (validObject(e1) && validObject(e2))
  let name = arguments[2]
  let options = arguments[3]
  if (typeof name === 'object') {
    options = name
    name = undefined
  }
  if (name === undefined) {name = 'emitAsync'}
  if (!options) {options = {}}

  return registerPipe(e1, e2, name, function (pipes) {
    return async function () {
      const delivered = takeChain(this)
      const data = snapshotTargets(pipes)
      const asyncMode = options.asyncMode || 'serial'
      const resultMode = options.resultMode

      const forward = async (target, args) => {
        if (delivered.has(target)) {return}
        if (throwsOnEmit(target, args)) {return}
        delivered.add(target)
        const fn = target[name] || target.emitAsync || emit
        return chainHop(fn, target, args, delivered)
      }

      // Read signal from source emitter's runtime options, if configured
      const signal = this._eeRuntimeOptions && this._eeRuntimeOptions.signal

      if (asyncMode === 'parallel') {
        const promises = [emit.apply(this, arguments)]
        for (let i = 0; i < data.length; ++i) {
          promises.push(forward(data[i], arguments))
        }
        const results = await Promise.all(promises)
        if (resultMode === 'collect') return results
        if (resultMode === 'first') return results.find(r => r !== undefined)
        // Default: 'last' — return last non-undefined result in the pipe chain
        for (let i = results.length - 1; i >= 0; i--) {
          if (results[i] !== undefined) return results[i]
        }
      } else {
        const mainResult = await emit.apply(this, arguments)
        const allResults = [mainResult]
        for (let i = 0; i < data.length; ++i) {
          // Check signal before forwarding to each pipe target in serial mode
          if (signal && signal.aborted) break
          const res = await forward(data[i], arguments)
          allResults.push(res)
        }
        if (resultMode === 'collect') return allResults
        if (resultMode === 'first') return allResults.find(r => r !== undefined)
        // Default: 'last' — return last non-undefined result in the pipe chain
        for (let i = allResults.length - 1; i >= 0; i--) {
          if (allResults[i] !== undefined) return allResults[i]
        }
      }
    }
  })
};

export default pipeAsync
