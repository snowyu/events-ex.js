import {assert} from "chai";

import pipe from '../src/pipe'
import pipeAsync from '../src/pipe-async'
import ee from '../src/wrap-event-emitter';

describe('pipe + pipeAsync coexist', () => {

	it('pipe first, then pipeAsync: emitAsync still forwards', async () => {
		const x = ee(), y = ee(), z = ee();
		let syncGot = 0, asyncGot = 0;
		y.on('sync', () => ++syncGot);
		z.on('async', () => ++asyncGot);

		pipe(x, y);
		pipeAsync(x, z);

		x.emit('sync');
		await x.emitAsync('async');

		assert.strictEqual(syncGot, 1);
		assert.strictEqual(asyncGot, 1);
	});

	it('pipeAsync first, then pipe: emit still forwards', async () => {
		const x = ee(), y = ee(), z = ee();
		let syncGot = 0, asyncGot = 0;
		y.on('sync', () => ++syncGot);
		z.on('async', () => ++asyncGot);

		pipeAsync(x, z);
		pipe(x, y);

		x.emit('sync');
		await x.emitAsync('async');

		assert.strictEqual(syncGot, 1);
		assert.strictEqual(asyncGot, 1);
	});

	it('same pair piped both ways forwards via emit and emitAsync', async () => {
		const x = ee(), y = ee();
		let syncGot = 0, asyncGot = 0;
		y.on('sync', () => ++syncGot);
		y.on('async', () => ++asyncGot);

		pipe(x, y);
		pipeAsync(x, y);

		x.emit('sync');
		await x.emitAsync('async');

		assert.strictEqual(syncGot, 1);
		assert.strictEqual(asyncGot, 1);
	});

	it('second pipe of the same variant reuses the patched method', async () => {
		const x = ee(), y = ee(), z = ee();
		let yGot = 0, zGot = 0;
		y.on('foo', () => ++yGot);
		z.on('foo', () => ++zGot);

		pipe(x, y);
		pipe(x, z);

		x.emit('foo');
		assert.strictEqual(yGot, 1);
		assert.strictEqual(zGot, 1);
	});

	it('closing one handle drops the target from the shared list', async () => {
		const x = ee(), y = ee(), z = ee();
		let ySync = 0, zAsync = 0;
		y.on('sync', () => ++ySync);
		z.on('async', () => ++zAsync);

		pipe(x, y);
		const asyncPipe = pipeAsync(x, z);
		asyncPipe.close();

		x.emit('sync');
		await x.emitAsync('async');

		assert.strictEqual(ySync, 1);
		assert.strictEqual(zAsync, 0);
	});

});
