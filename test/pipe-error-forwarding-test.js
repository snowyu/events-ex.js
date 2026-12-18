import {assert} from "chai";

import pipe from '../src/pipe'
import pipeAsync from '../src/pipe-async'
import ee from '../src/wrap-event-emitter';

describe('pipe error forwarding', () => {

	it('pipeAsync skips error hop when target has no error listener', async () => {
		const x = ee(), y = ee();
		let local = 0, forwarded = 0;
		x.on('error', () => ++local);
		y.on('anything', () => ++forwarded);

		pipeAsync(x, y);

		await x.emitAsync('error', new Error('boom'));
		assert.strictEqual(local, 1);
		assert.strictEqual(forwarded, 0);
	});

	it('pipeAsync forwards error when target has an error listener', async () => {
		const x = ee(), y = ee();
		let forwarded = 0;
		x.on('error', () => {});
		y.on('error', () => ++forwarded);

		pipeAsync(x, y);

		await x.emitAsync('error', new Error('boom'));
		assert.strictEqual(forwarded, 1);
	});

	it('pipe skips error hop when target has no error listener', () => {
		const x = ee(), y = ee();
		let local = 0;
		x.on('error', () => ++local);

		pipe(x, y);

		x.emit('error', new Error('boom'));
		assert.strictEqual(local, 1);
	});

	it('pipe forwards error when target has an error listener', () => {
		const x = ee(), y = ee();
		let forwarded = 0;
		x.on('error', () => {});
		y.on('error', () => ++forwarded);

		pipe(x, y);

		x.emit('error', new Error('boom'));
		assert.strictEqual(forwarded, 1);
	});

	it('forwards error when the target inherits _events via prototype', () => {
		const x = ee(), parent = ee();
		let forwarded = 0;
		x.on('error', () => {});
		parent.on('error', () => ++forwarded);
		const child = Object.create(parent);

		pipe(x, child);

		x.emit('error', new Error('boom'));
		assert.strictEqual(forwarded, 1);
	});

	it('emitAsync still rejects when the source has no error listener', async () => {
		const x = ee(), y = ee();
		pipeAsync(x, y);
		let rejected = null;
		try {
			await x.emitAsync('error', new Error('boom'));
		} catch (e) {rejected = e}
		assert.instanceOf(rejected, Error);
	});

	it('emit still throws when the source has no error listener', () => {
		const x = ee(), y = ee();
		pipe(x, y);
		assert.throws(() => x.emit('error', new Error('boom')));
	});

});
