import { describe, expect, it } from 'vitest';
import { getPillarTheme } from '$lib/core/index.js';
import { seriesColors } from './scales.js';

describe('seriesColors', () => {
	it("takes the pillar's categorical palette in order and cycles past its end", () => {
		const { palette } = getPillarTheme(1);
		const n = palette.categorical.length + 2;
		const cores = seriesColors(palette, n);
		expect(cores).toHaveLength(n);
		expect(cores.slice(0, palette.categorical.length)).toEqual(palette.categorical);
		expect(cores.slice(-2)).toEqual(palette.categorical.slice(0, 2));
	});

	it('falls back to the three Eixo 6 hues without a categorical palette', () => {
		expect(seriesColors({}, 4)).toHaveLength(4);
		expect(seriesColors({}, 4)[3]).toBe(seriesColors({}, 4)[0]);
	});
});
