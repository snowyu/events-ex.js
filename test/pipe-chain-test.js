import {assert} from "chai";

import pipe from '../src/pipe'
import ee from '../src/wrap-event-emitter';

describe('pipe chain', () => {

	it('sync pipe chain delivers through the whole chain', () => {
		const x = ee(), y = ee(), z = ee();
		let yGot = 0, zGot = 0;
		y.on('foo', () => ++yGot);
		z.on('foo', () => ++zGot);

		pipe(x, y);
		pipe(y, z);

		x.emit('foo');
		assert.strictEqual(yGot, 1);
		assert.strictEqual(zGot, 1);
	});

	it('three-level sync pipe chain delivers once at each hop', () => {
		const x = ee(), y = ee(), z = ee(), w = ee();
		let zGot = 0, wGot = 0;
		z.on('foo', () => ++zGot);
		w.on('foo', () => ++wGot);

		pipe(x, y);
		pipe(y, z);
		pipe(z, w);

		x.emit('foo');
		assert.strictEqual(zGot, 1);
		assert.strictEqual(wGot, 1);
	});

	it('diamond chain delivers the event to the shared target once', () => {
		const x = ee(), y = ee(), z = ee();
		let zGot = 0;
		z.on('foo', () => ++zGot);

		pipe(x, y);
		pipe(x, z);
		pipe(y, z);

		x.emit('foo');
		assert.strictEqual(zGot, 1);
	});

	it('cyclic pipes terminate without infinite forwarding', () => {
		const x = ee(), y = ee();
		let xGot = 0, yGot = 0;
		x.on('foo', () => ++xGot);
		y.on('foo', () => ++yGot);

		pipe(x, y);
		pipe(y, x);

		x.emit('foo');
		assert.strictEqual(xGot, 1);
		assert.strictEqual(yGot, 1);
	});

	it('closing a hop in the chain cuts the chain beyond it', () => {
		const x = ee(), y = ee(), z = ee();
		let zGot = 0;
		z.on('foo', () => ++zGot);

		pipe(x, y);
		const hop = pipe(y, z);

		x.emit('foo');
		assert.strictEqual(zGot, 1);

		hop.close();
		x.emit('foo');
		assert.strictEqual(zGot, 1);
	});

	it('chained target listeners run before its own forwarding', () => {
		const x = ee(), y = ee(), z = ee();
		const order = [];
		y.on('foo', () => order.push('y'));
		z.on('foo', () => order.push('z'));

		pipe(x, y);
		pipe(y, z);

		x.emit('foo');
		assert.deepEqual(order, ['y', 'z']);
	});
});
