import {assert} from "chai";

import pipe from '../src/pipe'
import pipeAsync from '../src/pipe-async'
import ee from '../src/wrap-event-emitter';

describe('pipe duplicate registration', () => {

	it('repeated pipe of the same pair delivers once', () => {
		const x = ee(), y = ee();
		let got = 0;
		y.on('foo', () => ++got);

		pipe(x, y);
		pipe(x, y);

		x.emit('foo');
		assert.strictEqual(got, 1);
	});

	it('repeated pipeAsync of the same pair delivers once', async () => {
		const x = ee(), y = ee();
		let got = 0;
		y.on('foo', () => ++got);

		pipeAsync(x, y);
		pipeAsync(x, y);

		await x.emitAsync('foo');
		assert.strictEqual(got, 1);
	});

	it('mixed variants of the same pair deliver once per emit', async () => {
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

	it('closing one handle of a repeated pair keeps the other alive', async () => {
		const x = ee(), y = ee();
		let got = 0;
		y.on('foo', () => ++got);

		const p1 = pipe(x, y);
		const p2 = pipeAsync(x, y);

		p1.close();
		await x.emitAsync('foo');
		assert.strictEqual(got, 1);

		p2.close();
		await x.emitAsync('foo');
		assert.strictEqual(got, 1);
	});

	it('double close of one handle does not affect the other', () => {
		const x = ee(), y = ee();
		let got = 0;
		y.on('foo', () => ++got);

		const p1 = pipe(x, y);
		const p2 = pipe(x, y);

		p1.close();
		p1.close();
		x.emit('foo');
		assert.strictEqual(got, 1);

		p2.close();
		x.emit('foo');
		assert.strictEqual(got, 1);
	});

});
