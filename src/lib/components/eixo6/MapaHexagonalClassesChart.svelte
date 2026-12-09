<script lang="ts">
	/**
	 * Mapa hexagonal por classes: o Brasil esquemático, uma célula por UF, cada
	 * uma na cor da classe do seu valor, com a sigla e o valor dentro.
	 *
	 * The hexagonal counterpart of `MapaUfChart`, with the same props — `values`,
	 * `breaks`, `classLabels`, `formatValue` — and the same stages
	 * (`MAPA_CLASSES_STEPS`), so a host can swap one for the other. The grid
	 * gives every UF the same size, so the small states of the North-east carry
	 * their value like the large ones, and regions can be pulled apart
	 * (`regionGap`).
	 *
	 * Colour is the pillar's sequential ramp, pale to deep, one step per class.
	 * Tiles and labels come from the builder's hex maps (`core/hexMap`): the UF
	 * code above the centre and the value below it, in a light or dark ink,
	 * whichever reads on the fill.
	 */
	import chroma from 'chroma-js';
	import HexChoropleth from '$lib/core/components/hexMap/HexChoropleth.svelte';
	import HitTarget from '$lib/core/components/interaction/HitTarget.svelte';
	import { HoverState } from '$lib/core/interaction/hover.svelte.js';
	import { choroplethLayout, hexRadiusForWidth } from '$lib/core/layouts/hexMap';
	import type { BrazilianRegion, ChoroplethDatum } from '$lib/core/layouts/hexMap';
	import { getPillarTheme } from '$lib/core/theme';
	import { fontSize, fontWeight, strokeWidth } from '$lib/core/theme/tokens';
	import { formatLocale } from '$lib/core/format';
	import { BRAZIL_STATE_LABELS, type BrazilState } from '$lib/charts/brazilStates';
	import ChartShell from './ChartShell.svelte';
	import type { MapaUfValor } from './data.js';
	import { classesFrom, sequentialRamp } from './scales.js';
	import type { FrameProps, ScrollytellingProps } from './types.js';

	type Props = FrameProps &
		ScrollytellingProps & {
			values: MapaUfValor[];
			/** Ascending lower bounds of every class above the first. */
			breaks: number[];
			/** One name per class; without them the legend writes the ranges. */
			classLabels?: string[];
			formatValue?: (value: number) => string;
			/** Writes how many UFs fall in each class after its name in the legend. */
			legendCounts?: boolean;
			/** How far regions are pulled apart, as a share of the hexagon radius (0 to 1). */
			regionGap?: number;
			/** Overrides the Eixo 6 palette. */
			pillarId?: number;
		};

	let {
		values,
		breaks,
		classLabels,
		formatValue = (value: number) => formatLocale.format(',.1~f')(value),
		legendCounts = false,
		regionGap = 0,
		width,
		height,
		title,
		subtitle,
		source,
		step = -1,
		highlight = null,
		focusIndex = null,
		interactive = true,
		pillarId = 6
	}: Props = $props();

	let theme = $derived(getPillarTheme(pillarId));
	const hover = new HoverState();
	/** Stage 0 draws the grid alone; stage 1 paints the classes and writes the values. */
	let painted = $derived(step < 0 || step >= 1);

	// Written back by the shell once it has measured (or from `width`).
	let shellWidth = $state(0);

	/** Past this the hexagons get too big for the page. */
	const MAX_WIDTH = 560;
	/** Below these radii the UF code, then the value, no longer fit inside the tiles. */
	const MIN_NAME_RADIUS = 12;
	const MIN_VALUE_RADIUS = 20;

	const margin = { top: 4, right: 4, bottom: 4, left: 4 };
	let plotWidth = $derived(Math.max(0, Math.min(shellWidth - 8, MAX_WIDTH)));

	const isUf = (uf: string): uf is BrazilState => uf in BRAZIL_STATE_LABELS;
	let known = $derived(values.filter((v) => isUf(v.uf)));

	let classes = $derived(classesFrom(breaks, formatValue, classLabels));
	let ramp = $derived(sequentialRamp(theme.palette, classes.count));

	let radius = $derived(hexRadiusForWidth(Math.max(1, plotWidth), regionGap));
	let layout = $derived(
		choroplethLayout(known, {
			radius,
			offsetK: regionGap,
			getUf: (v) => v.uf,
			getValue: (v) => v.value,
			breaks
		})
	);
	let figureHeight = $derived(height ?? layout.height + margin.top + margin.bottom);

	/** WCAG AA for text, as in the builder's maps. */
	const MIN_LIGHT_LABEL_CONTRAST = 4.5;
	const inkOn = (fill: string) =>
		chroma.contrast(theme.palette.base[100], fill) >= MIN_LIGHT_LABEL_CONTRAST
			? theme.palette.base[100]
			: theme.palette.neutral[300];
	let inks = $derived(ramp.map(inkOn));

	const REGION_NAMES: Record<string, BrazilianRegion> = {
		Norte: 'N',
		Nordeste: 'NE',
		'Centro-Oeste': 'CO',
		Sudeste: 'SE',
		Sul: 'S'
	};

	/** Every tile, data or not, in the grid's order: the hover and keyboard order. */
	let cells = $derived.by(() => {
		const byUf = new Map(layout.data.map((d) => [d.ufCode, d]));
		return [...layout.tiles.values()].map((tile, index) => ({
			...tile,
			index,
			datum: byUf.get(tile.ufCode)
		}));
	});

	let activeIndex = $derived(focusIndex ?? hover.index);
	let activeCell = $derived(activeIndex === null ? null : (cells[activeIndex] ?? null));

	/** `highlight`: a UF code, a region (its name or code) or a class label. */
	function inHighlight(ufCode: string, region: BrazilianRegion, datum?: ChoroplethDatum<unknown>) {
		if (highlight === null) return true;
		if (highlight === ufCode) return true;
		if (REGION_NAMES[highlight] === region || highlight === region) return true;
		return painted && datum !== undefined && classes.labels[datum.step] === highlight;
	}

	const nameOf = (uf: string) => (isUf(uf) ? BRAZIL_STATE_LABELS[uf] : uf);

	let tooltip = $derived.by(() => {
		if (!activeCell) return null;
		const d = activeCell.datum;
		return {
			title: nameOf(activeCell.ufCode),
			rows:
				d && painted
					? [{ label: classes.labels[d.step], value: formatValue(d.value), color: ramp[d.step], emphasis: true }]
					: [{ label: d ? 'Valor' : 'Sem dado', value: '—' }]
		};
	});

	let legend = $derived(
		classes.labels.map((label, i) => ({
			label: legendCounts ? `${label} (${layout.data.filter((d) => d.step === i).length})` : label,
			color: ramp[i],
			dot: true
		}))
	);

	let table = $derived({
		caption: title ?? 'Valor por UF',
		columns: ['UF', 'Valor', 'Classe'],
		rows: cells.map((c) => [
			nameOf(c.ufCode),
			c.datum ? formatValue(c.datum.value) : '—',
			c.datum ? classes.labels[c.datum.step] : '—'
		])
	});
</script>

<ChartShell
	{theme}
	{width}
	bind:measuredWidth={shellWidth}
	height={figureHeight}
	{margin}
	{title}
	{subtitle}
	{source}
	{hover}
	{tooltip}
	{legend}
	{table}
	ariaLabel={title ?? 'Valor por UF'}
>
	{#snippet children({ container })}
		{#if plotWidth > 0}
			<g class="fade">
				<HexChoropleth
					{layout}
					stepColors={painted ? ramp : ramp.map(() => theme.palette.base[200])}
					emptyFill={theme.palette.base[200]}
					tileStroke={theme.palette.base[100]}
					tileStrokeWidth={strokeWidth.sm}
					tileOpacity={(d, tile) => (inHighlight(tile.ufCode, tile.region, d) ? 1 : 0.3)}
					showNames={radius >= MIN_NAME_RADIUS}
					showValues={painted && radius >= MIN_VALUE_RADIUS}
					formatValue={(d) => formatValue(d.value)}
					labelFill={(d) => (d && painted ? inks[d.step] : theme.palette.neutral[100])}
					nameFontSize={radius >= 26 ? fontSize.sm : fontSize.xs}
					nameFontWeight={fontWeight.bold}
					valueFontSize={fontSize.xs}
					valueFontWeight={fontWeight.medium}
				/>
			</g>

			{#if interactive}
				{#each cells as cell (cell.ufCode)}
					<HitTarget
						{hover}
						{container}
						index={cell.index}
						x={0}
						y={0}
						d={layout.pathData}
						transform="translate({cell.position.x},{cell.position.y})"
						label="{nameOf(cell.ufCode)}: {cell.datum && painted ? formatValue(cell.datum.value) : 'sem dado'}"
					/>
				{/each}
			{/if}
		{/if}
	{/snippet}
</ChartShell>

<style>
	.fade :global(path),
	.fade :global(g) {
		transition:
			opacity 450ms ease-out,
			fill 450ms ease-out;
	}

	@media (prefers-reduced-motion: reduce) {
		.fade :global(path),
		.fade :global(g) {
			transition: none;
		}
	}
</style>
