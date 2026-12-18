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

describe('pipe error hop and raiseError', () => {

	it('pipe skips the error hop to a target with raiseError: true', () => {
		const x = ee(), y = ee();
		let local = 0, target = 0;
		x.on('error', () => ++local);
		y.setEmitterOptions({raiseError: true});
		y.on('error', () => ++target);

		pipe(x, y);

		x.emit('error', new Error('boom'));
		assert.strictEqual(local, 1, 'source listener still runs');
		assert.strictEqual(target, 0, 'raised target never receives the error');
	});

	it('pipeAsync does not reject when the target has raiseError: true', async () => {
		const x = ee(), y = ee();
		let local = 0, target = 0;
		x.on('error', () => ++local);
		y.setEmitterOptions({raiseError: true});
		y.on('error', () => ++target);

		pipeAsync(x, y);

		await x.emitAsync('error', new Error('boom'));
		assert.strictEqual(local, 1, 'source listener still runs');
		assert.strictEqual(target, 0, 'raised target never receives the error');
	});

	it('the guard honors runtime options set via configure()', () => {
		const x = ee(), y = ee().configure({raiseError: true});
		let local = 0, target = 0;
		x.on('error', () => ++local);
		y.on('error', () => ++target);

		pipe(x, y);

		x.emit('error', new Error('boom'));
		assert.strictEqual(local, 1, 'source listener still runs');
		assert.strictEqual(target, 0, 'configured raised target never receives the error');
	});

	it('the guard honors a runtime raiseError: false over an emitter option of true', () => {
		const x = ee();
		const base = ee();
		base.setEmitterOptions({raiseError: true});
		const y = base.configure({raiseError: false});
		let forwarded = 0;
		x.on('error', () => {});
		y.on('error', () => ++forwarded);

		pipe(x, y);

		x.emit('error', new Error('boom'));
		assert.strictEqual(forwarded, 1, 'swallowing target receives the error');
	});

	it('pipe forwards error through a listener-less raiseError: false target in a chain', () => {
		const x = ee(), mid = ee(), leaf = ee();
		let local = 0, got = 0;
		x.on('error', () => ++local);
		mid.setEmitterOptions({raiseError: false});
		leaf.on('error', () => ++got);

		pipe(x, mid);
		pipe(mid, leaf);

		x.emit('error', new Error('boom'));
		assert.strictEqual(local, 1, 'source listener still runs');
		assert.strictEqual(got, 1, 'the hop is safe, so the chain stays reachable');
	});

	it('pipeAsync forwards error through a listener-less raiseError: false target in a chain', async () => {
		const x = ee(), mid = ee(), leaf = ee();
		let local = 0, got = 0;
		x.on('error', () => ++local);
		mid.setEmitterOptions({raiseError: false});
		leaf.on('error', () => ++got);

		pipeAsync(x, mid);
		pipeAsync(mid, leaf);

		await x.emitAsync('error', new Error('boom'));
		assert.strictEqual(local, 1, 'source listener still runs');
		assert.strictEqual(got, 1, 'the hop is safe, so the chain stays reachable');
	});

	it('a target with raiseError: true still receives non-error events', () => {
		const x = ee(), y = ee();
		let got = 0;
		y.setEmitterOptions({raiseError: true});
		y.on('foo', () => ++got);

		pipe(x, y);

		x.emit('foo');
		assert.strictEqual(got, 1);
	});

	it('direct emit on a target with raiseError: true still throws', () => {
		const y = ee();
		y.setEmitterOptions({raiseError: true});
		y.on('error', () => {});
		assert.throws(() => y.emit('error', new Error('boom')));
	});

	it('pipe skips the error hop to a target in explicit null raiseError mode', () => {
		const x = ee(), y = ee();
		let local = 0, target = 0;
		x.on('error', () => ++local);
		y.setEmitterOptions({raiseError: null});
		y.on('error', () => ++target);

		pipe(x, y);

		x.emit('error', new Error('boom'));
		assert.strictEqual(local, 1, 'source listener still runs');
		assert.strictEqual(target, 0, 'null-mode target rethrows after handling, so it is skipped');
	});

	it('pipeAsync does not reject when the target is in explicit null raiseError mode', async () => {
		const x = ee(), y = ee();
		let local = 0, target = 0;
		x.on('error', () => ++local);
		y.setEmitterOptions({raiseError: null});
		y.on('error', () => ++target);

		pipeAsync(x, y);

		await x.emitAsync('error', new Error('boom'));
		assert.strictEqual(local, 1, 'source listener still runs');
		assert.strictEqual(target, 0, 'null-mode target rethrows after handling, so it is skipped');
	});

	it('direct emit on a null-mode target still throws after handling', () => {
		const y = ee();
		let ran = 0;
		y.setEmitterOptions({raiseError: null});
		y.on('error', () => ++ran);
		assert.throws(() => y.emit('error', new Error('boom')));
		assert.strictEqual(ran, 1);
	});

});
