import {assert} from "chai";

import ee from '../src/wrap-event-emitter';
import {Event} from '../src/event'
import pipe from '../src/pipe'
import pipeAsync from '../src/pipe-async'
import {continueEmit, continueEmitAsync} from '../src/continue-emit'
import {sleep} from './test-helper'

describe('result accumulator: one emitter', () => {

	it('sync emit chains listener results into evt.result', () => {
		const x = ee();
		x.on('transform', function () { return 'step1' });
		x.on('transform', function () { return this.result + ' -> step2' });
		assert.strictEqual(x.emit('transform'), 'step1 -> step2');
	});

	it('sync emit keeps the last non-undefined result under resultMode last', () => {
		const x = ee();
		x.setEmitterOptions({resultMode: 'last'});
		x.on('transform', function () { return 'a' });
		x.on('transform', function () {});
		x.on('transform', function () { return this.result + 'b' });
		assert.strictEqual(x.emit('transform'), 'ab');
	});

	it('sync emit under resultMode first keeps the first defined result and stops scanning', () => {
		const x = ee();
		x.setEmitterOptions({resultMode: 'first'});
		let later = 0;
		x.on('transform', function () { return 'win' });
		x.on('transform', function () { ++later; return 'ignored' });
		assert.strictEqual(x.emit('transform'), 'win');
		assert.strictEqual(later, 0);
	});

	it('sync emit under resultMode collect gathers every result', () => {
		const x = ee();
		x.setEmitterOptions({resultMode: 'collect'});
		x.on('transform', () => 'a');
		x.on('transform', () => undefined);
		x.on('transform', () => 'b');
		assert.deepEqual(x.emit('transform'), ['a', undefined, 'b']);
	});

	it('sync emit with no listeners still returns undefined', () => {
		assert.isUndefined(ee().emit('transform'));
	});

	it('async emit chains listener results into evt.result', async () => {
		const x = ee();
		x.on('transform', function () { return 'step1' });
		x.on('transform', function () { return this.result + ' -> step2' });
		assert.strictEqual(await x.emitAsync('transform'), 'step1 -> step2');
	});
})

describe('result accumulator across pipeAsync hops', () => {

	it('target listener sees the source accumulated result (issue #6)', async () => {
		const source = ee(), target = ee();
		pipeAsync(source, target);
		source.on('transform', function () { return 'step1' });
		target.on('transform', function () { return this.result + ' -> step2' });
		assert.strictEqual(await source.emitAsync('transform'), 'step1 -> step2');
	});

	it('multi-hop chains the accumulator through every emitter', async () => {
		const x = ee(), y = ee(), z = ee();
		pipeAsync(x, y);
		pipeAsync(y, z);
		x.on('t', function () { return 'x' });
		y.on('t', function () { return this.result + 'y' });
		z.on('t', function () { return this.result + 'z' });
		assert.strictEqual(await x.emitAsync('t'), 'xyz');
	});

	it('fan-out hops continue the accumulator in delivery order', async () => {
		const x = ee(), y = ee(), z = ee();
		pipeAsync(x, y);
		pipeAsync(x, z);
		const seen = [];
		x.on('t', () => 'seed');
		y.on('t', function () { seen.push(this.result); return this.result + '/y' });
		z.on('t', function () { seen.push(this.result); return this.result + '/z' });
		assert.strictEqual(await x.emitAsync('t'), 'seed/y/z');
		assert.deepEqual(seen, ['seed', 'seed/y']);
	});

	it('undefined source result leaves the accumulator empty downstream', async () => {
		const x = ee(), y = ee();
		pipeAsync(x, y);
		x.on('t', () => undefined);
		y.on('t', function () { return this.result === undefined ? 'blank' : 'got:' + this.result });
		assert.strictEqual(await x.emitAsync('t'), 'blank');
	});

	it('pipeAsync resultMode first seeds the winner downstream and keeps it', async () => {
		const x = ee(), y = ee();
		pipeAsync(x, y, {resultMode: 'first'});
		x.on('t', () => 'win');
		const seen = [];
		y.on('t', function () { seen.push(this.result); return 'ignored' });
		assert.strictEqual(await x.emitAsync('t'), 'win');
		assert.deepEqual(seen, ['win']);
	});

	it('a seeded first-mode segment cannot overwrite the winner', async () => {
		const x = ee(), y = ee();
		y.setEmitterOptions({resultMode: 'first'});
		pipeAsync(x, y, {resultMode: 'first'});
		x.on('t', () => 'win');
		y.on('t', function () { return this.result === 'win' ? 'overwrite' : 'lost' });
		assert.strictEqual(await x.emitAsync('t'), 'win');
	});

	it('pipeAsync resultMode collect does not seed segments', async () => {
		const x = ee(), y = ee();
		pipeAsync(x, y, {resultMode: 'collect'});
		const seen = [];
		x.on('t', () => 'a');
		y.on('t', function () { seen.push(this.result); return 'b' });
		assert.deepEqual(await x.emitAsync('t'), ['a', 'b']);
		assert.deepEqual(seen, [undefined]);
	});

	it('parallel mode carries no accumulator (no ordering to build one on)', async () => {
		const x = ee(), y = ee();
		pipeAsync(x, y, {asyncMode: 'parallel'});
		x.on('t', () => 'x');
		const seen = [];
		y.on('t', function () { seen.push(this.result); return this.result === undefined ? 'blank' : this.result + 'y' });
		assert.strictEqual(await x.emitAsync('t'), 'blank');
		assert.deepEqual(seen, [undefined]);
	});

	it('a failing seeded segment keeps the accumulator at the seed', async () => {
		const x = ee(), y = ee();
		pipeAsync(x, y);
		x.on('t', () => 'keep');
		y.on('t', () => { throw new Error('boom') });
		assert.strictEqual(await x.emitAsync('t'), 'keep');
	});

	it('concurrent piped emits never mix accumulators', async () => {
		const x = ee(), y = ee();
		pipeAsync(x, y);
		const seen = [];
		x.on('t', async function (v) { await sleep(10); return v + '/x' });
		y.on('t', async function (v) { await sleep(10); seen.push(this.result === v + '/x'); return this.result + '/y' });
		const results = await Promise.all([x.emitAsync('t', 'a'), x.emitAsync('t', 'b')]);
		assert.deepEqual(seen, [true, true]);
		assert.deepEqual(results, ['a/x/y', 'b/x/y']);
	});

	it('a listenerless middle emitter passes the seed through', async () => {
		const x = ee(), m = ee(), z = ee();
		pipeAsync(x, m);
		pipeAsync(m, z);
		x.on('t', () => 's');
		z.on('t', function () { return this.result + '/z' });
		assert.strictEqual(await x.emitAsync('t'), 's/z');
	});

	it('manual hop continues into a patched mid emitter and beyond', async () => {
		const a = ee(), mid = ee(), end = ee();
		pipeAsync(mid, end);
		a.on('t', () => 's');
		a.on('t', function () { return continueEmitAsync(mid, this, 't') });
		mid.on('t', function () { return this.result + 'm' });
		end.on('t', function () { return this.result + 'e' });
		assert.strictEqual(await a.emitAsync('t'), 'sme');
	});

	it('accumulator survives cycle-safe single delivery', async () => {
		const x = ee(), y = ee(), z = ee();
		pipeAsync(x, y);
		pipeAsync(y, x);
		pipeAsync(y, z);
		x.on('t', function () { return 'x' });
		z.on('t', function () { return this.result + 'z' });
		assert.strictEqual(await x.emitAsync('t'), 'xz');
	});
})

describe('result accumulator across sync pipe hops', () => {

	it('sync pipe target sees the seed and emit returns the accumulated chain', () => {
		const x = ee(), y = ee();
		pipe(x, y);
		x.on('t', function () { return 'x' });
		y.on('t', function () { return this.result + 'y' });
		assert.strictEqual(x.emit('t'), 'xy');
	});

	it('sync multi-hop pipe chains the accumulator', () => {
		const x = ee(), y = ee(), z = ee();
		pipe(x, y);
		pipe(y, z);
		x.on('t', function () { return 'x' });
		y.on('t', function () { return this.result + 'y' });
		z.on('t', function () { return this.result + 'z' });
		assert.strictEqual(x.emit('t'), 'xyz');
	});
})

describe('continueEmit primitives for hand-rolled forwarding', () => {

	it('continueEmitAsync forwards the current event as a chain continuation', async () => {
		const source = ee(), target = ee();
		source.on('t', function () { return 'step1' });
		source.on('t', async function () { return continueEmitAsync(target, this, 't') });
		target.on('t', function () { return this.result + ' -> step2' });
		assert.strictEqual(await source.emitAsync('t'), 'step1 -> step2');
	});

	it('continueEmit forwards synchronously with the current accumulator', () => {
		const source = ee(), target = ee();
		source.on('t', function () { return 'step1' });
		source.on('t', function () { return continueEmit(target, this, 't') });
		target.on('t', function () { return this.result + ' -> step2' });
		assert.strictEqual(source.emit('t'), 'step1 -> step2');
	});

	it('continueEmitAsync stops a cycle it creates (target pipes back to source)', async () => {
		const source = ee(), target = ee();
		pipeAsync(target, source);
		let targetRuns = 0;
		source.on('t', function () { return continueEmitAsync(target, this, 't') });
		target.on('t', function () { ++targetRuns; return 't' });
		await source.emitAsync('t');
		assert.strictEqual(targetRuns, 1);
	});

	it('continueEmit rejects a target without a callable emit', () => {
		assert.throws(() => continueEmit({}, Event({}, 't')), /is not a function/);
	});
})
