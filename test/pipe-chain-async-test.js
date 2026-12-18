import {assert} from "chai";

import pipe from '../src/pipe'
import pipeAsync from '../src/pipe-async'
import ee from '../src/wrap-event-emitter';

describe('pipeAsync chain', () => {

	it('async chain delivers through the whole chain', async () => {
		const x = ee(), y = ee(), z = ee();
		let yGot = 0, zGot = 0;
		y.on('foo', () => ++yGot);
		z.on('foo', () => ++zGot);

		pipeAsync(x, y);
		pipeAsync(y, z);

		await x.emitAsync('foo');
		assert.strictEqual(yGot, 1);
		assert.strictEqual(zGot, 1);
	});

	it('three-level async chain delivers once at each hop', async () => {
		const x = ee(), y = ee(), z = ee(), w = ee();
		let zGot = 0, wGot = 0;
		z.on('foo', () => ++zGot);
		w.on('foo', () => ++wGot);

		pipeAsync(x, y);
		pipeAsync(y, z);
		pipeAsync(z, w);

		await x.emitAsync('foo');
		assert.strictEqual(zGot, 1);
		assert.strictEqual(wGot, 1);
	});

	it('serial diamond delivers to the shared target once', async () => {
		const x = ee(), y = ee(), z = ee();
		let zGot = 0;
		z.on('foo', () => ++zGot);

		pipeAsync(x, y);
		pipeAsync(x, z);
		pipeAsync(y, z);

		await x.emitAsync('foo');
		assert.strictEqual(zGot, 1);
	});

	it('parallel diamond delivers to the shared target once', async () => {
		const x = ee(), y = ee(), z = ee();
		let zGot = 0;
		z.on('foo', () => ++zGot);

		pipeAsync(x, y, 'emitAsync', {asyncMode: 'parallel'});
		pipeAsync(x, z, 'emitAsync', {asyncMode: 'parallel'});
		pipeAsync(y, z, 'emitAsync', {asyncMode: 'parallel'});

		await x.emitAsync('foo');
		assert.strictEqual(zGot, 1);
	});

	it('concurrent emits keep independent chain contexts', async () => {
		const x = ee(), y = ee(), z = ee();
		let zGot = 0;
		z.on('foo', () => ++zGot);

		pipeAsync(x, y);
		pipeAsync(x, z);
		pipeAsync(y, z);

		await Promise.all([x.emitAsync('foo'), x.emitAsync('foo')]);
		assert.strictEqual(zGot, 2);
	});

	it('interleaved emits from different sources sharing a chain stay single delivery', async () => {
		const s = ee(), t = ee(), x = ee(), y = ee(), z = ee();
		let zGot = 0;
		z.on('foo', () => ++zGot);

		pipeAsync(s, x);
		pipeAsync(t, y);
		pipeAsync(x, z);
		pipeAsync(y, z);
		pipeAsync(x, y);

		await Promise.all([s.emitAsync('foo'), t.emitAsync('foo')]);
		assert.strictEqual(zGot, 2);
	});

	it('a direct re-emitAsync from a chained listener delivers again', async () => {
		const x = ee(), y = ee();
		let yGot = 0, reentered = false;
		y.on('foo', function () {
			++yGot;
			if (!reentered) {
				reentered = true;
				return x.emitAsync('foo');
			}
		});

		pipeAsync(x, y);

		await x.emitAsync('foo');
		assert.strictEqual(yGot, 2);
	});

	it('closing a hop cuts the async chain beyond it', async () => {
		const x = ee(), y = ee(), z = ee();
		let zGot = 0;
		z.on('foo', () => ++zGot);

		pipeAsync(x, y);
		const hop = pipeAsync(y, z);

		await x.emitAsync('foo');
		assert.strictEqual(zGot, 1);

		hop.close();
		await x.emitAsync('foo');
		assert.strictEqual(zGot, 1);
	});

	it('a shared source graph piped both sync and async stays single delivery per emit', async () => {
		const x = ee(), y = ee(), z = ee();
		let yGot = 0, zGot = 0;
		y.on('foo', () => ++yGot);
		z.on('foo', () => ++zGot);

		pipe(x, y);
		pipe(x, z);
		pipe(y, z);
		pipeAsync(x, y);
		pipeAsync(x, z);
		pipeAsync(y, z);

		x.emit('foo');
		assert.strictEqual(zGot, 1);

		await x.emitAsync('foo');
		assert.strictEqual(zGot, 2);
		assert.strictEqual(yGot, 2);
	});

	it('the error hop guard applies at every hop of the chain', async () => {
		const x = ee(), y = ee(), z = ee();
		let yErrored = 0;
		x.on('error', () => {});
		y.on('error', () => ++yErrored);

		pipeAsync(x, y);
		pipeAsync(y, z);

		await x.emitAsync('error', new Error('boom'));
		assert.strictEqual(yErrored, 1);
	});

	it('emitAsync arguments pass through every hop intact', async () => {
		const x = ee(), y = ee(), z = ee();
		let seen = null;
		z.on('foo', (a, b) => {seen = [a, b]});

		pipeAsync(x, y);
		pipeAsync(y, z);

		await x.emitAsync('foo', 'a', 'b');
		assert.deepEqual(seen, ['a', 'b']);
	});

});
