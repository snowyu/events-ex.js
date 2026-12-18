import {assert} from "chai";

import pipeAsync from '../src/pipe-async'
import ee from '../src/wrap-event-emitter';

describe('pipeAsync cycle guard', () => {
	it('cyclic async pipes terminate without looping', async () => {
		const x = ee(), y = ee();
		let xGot = 0, yGot = 0;
		x.on('foo', () => ++xGot);
		y.on('foo', () => ++yGot);

		pipeAsync(x, y);
		pipeAsync(y, x);

		await x.emitAsync('foo');
		assert.strictEqual(xGot, 1);
		assert.strictEqual(yGot, 1);
	});
});
