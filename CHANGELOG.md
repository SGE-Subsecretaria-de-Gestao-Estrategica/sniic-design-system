# Changelog

All notable changes to this project will be documented in this file.

## [4.5.0] - 2026-12-15

### Added
- **`BolhasMatrizChart`**: for a long series with one column per year. `labelPosition: 'below'` sets each value under the row's bubbles, centred on its column, instead of beside the bubble, so the columns can be narrow. Rows take `shares` (a second figure under the value — usually the share of the column's total — formatted by `formatShare`, and added to the tooltip and table), `color` (one fill for the row instead of the sequential ramp) and `group` (consecutive rows with the same group sit under one heading, with a rule above it). `omitZero` draws neither bubble nor label where the value is 0. A row's `note` now wraps in the gutter. All optional: without them the chart draws as before. Story *Série longa, com grupos*.

## [4.4.0] - 2026-12-09

### Added
- **`MapaHexagonalClassesChart`** (*Mapa hexagonal por classes*): one value per UF on the hexagonal grid, each tile in the colour of its class on the pillar's sequential ramp, with the UF code and the value inside. Same props as `MapaUfChart` — `values: MapaUfValor[]`, `breaks`, `classLabels`, `formatValue` — and the same stages (`MAPA_CLASSES_STEPS`), so a host can swap one for the other; plus `legendCounts` and `regionGap`. `highlight` takes a UF code, a region (name or code) or a class label. Story and catalog card under *Território*.
- **`choroplethLayout`**: `breaks` cuts the steps at chosen points (`breaks.length + 1` steps, a value equal to a break opening its step) instead of equal slices of the domain; `stepScale` is then a threshold scale.
- **`<HexChoropleth>`**: `tileOpacity`, applied to the tile and its labels, as in `<HexCategorical>`.

## [4.3.0] - 2026-12-09

### Added
- **Eixo 6 charts**: `seriesColors` and `sequentialRamp` are exported. `seriesColors(palette, n)` is the colour each series takes when a chart gets no `colors` (`FitasRanqueadas`, `FaixasParticipacao`, `LinhasComparadas` with `colorBy: "series"`…); with `getPillarTheme(pillarId).palette` it lets an app paint legends, chips or tables outside the chart in the chart's colours, without copying the rule.

## [4.2.0] - 2026-10-27

### Added
- **Theme**: palettes for Eixos 2, 3, 4, 5, 7 and 8 (`eixo2Palette`, `eixo3Palette`, `eixo4Palette`, `eixo5Palette`, `eixo7Palette`, `eixo8Palette`), each with `primary`, `primaryVariant`, `secondary`, `secondaryVariant` and `accent`. All eight eixos are in `eixoPalettes` and `pillarPalettes`, so `getPillarTheme(n)` and the builder's pillar picker take any of them.

## [4.1.0] - 2026-10-23

### Added
- **`PontosCoberturaChart`** (*Pontos de cobertura*), with `PontosCoberturaDatum` and `PONTOS_COBERTURA_STEPS`: one category per row, a dot at its value on a light track, rows in a block per `group` (rede, etapa, localização…), and an optional dashed `reference` (named by `referenceLabel`) across every block. Made for indicators near the top for everyone: the axis starts where the data does (or at `min` / `max`) and marks the cut with the torn-axis glyph; position is the only encoding. `sort` (`desc` or `none`), `formatValue`, `formatTick`, `formatDifference` (distance to the reference, in the tooltip and table). Steps: the dots, the reference, the values. Story and catalog card under *Comparar categorias*.
- **`BarraParticaoChart`** (*Barra de partição*), with `BarraParticaoLinha`, `BarraParticaoParte` and `BARRA_PARTICAO_STEPS`: the parts of a whole as ranking bars from the same zero, each on a light track worth the whole (100%); a part with `parts` is followed by thinner rows, one per piece, on a track as long as the part and still on the whole's scale — for "of those that have it, how many…". Values in a column past the 100% end, a piece's share being of its part (`pieceSuffix`, "da parte" by default); several rows (`label`) become named blocks. Steps: the parts, then the pieces. Story and catalog card.
- **`coverageDotsLayout`** + **`<CoverageDots>`** (`COVERAGE_DOTS_DEFAULTS`, `CoverageDot`, `CoverageBlock`, `CoverageAxis`, `CoverageReference`, …): rows by `getCategory` / `getValue`, blocks by `getGroup` (`groupOrder`), `sort` and `categoryOrder` within a block, `valueDomain` to pin either end, `reference`; the layout returns `truncated` when the axis doesn't reach zero, and each row's `delta` to the reference.
- **`partitionBarsLayout`** + **`<PartitionBars>`** (`PARTITION_BARS_DEFAULTS`, `PartitionRow`, `PartitionBlock`, …): parts by `getPart`, pieces by `getSubpart` (a piece empty or named like its part is the part itself), wholes by `getCategory`; each row carries its `share` (of its track) and `shareOfTotal`. Bars take the `capsule` role.
- **Theme**: `coverageDots` (`CoverageDotsStyle`: track, marker, reference line, block names) and `partition` (`PartitionStyle`: track, block names) roles.
- **Builder**: *Pontos de cobertura* (channels Categoria, Valor, Recorte; reference line and its name, axis start and end, row height, gap, dot radius, right inset) and *Barra de partição* (channels Parte, Valor, Pedaço da parte, Todo; bar thicknesses, gap, value space, text after a piece's share), both under Categorias.

## [4.0.0] - 2026-10-22

### Added
- **Builder**: *Linhas* and *Fitas ranqueadas* accept a figure height down to 80 px (the other charts keep 160). Chart definitions take `minSize`; `setStyle` takes the registry to clamp to the chart's `sizeLimits`, and `setChart` clamps the stored sizes to the new chart's.
- **Builder**: *Colunas de bolhas* has *Cor de cada grupo*. *Automática* keeps the G6.12 look (the main group in steps from primary to primary variant along the categories, the others in secondary); any group can take one colour for all its categories (pillar colours, step colours, neutrals) or a ramp along its categories (primary → variant or secondary → variant). `colors` options take `ramps` (`rampColorChoices`, `pickedItemFills`, `fillSwatch`), `itemLabel` and `automatic: "mainRamp"`. A value inside a bubble is written in the light base colour where it reaches WCAG AA on the fill (a ramp's step at its midpoint), otherwise in neutral, like the choropleth and the heatmap (`labelColorOn`).
- **`<BubbleColumns>`**: `valueFill` (a value or `(item, column) => colour`) colours the value labels; left undefined, they keep `labelFill`.
- **Builder**: *Mapa de calor* and *Coroplético* have *Escala de cores*: their own ramp, or one from a base colour (100, 200 or 300) to a pillar colour (primary, primary variant, secondary or secondary variant), from the base to the colour or back. Options in `registry/ramps.ts` (`rampKindOption`, `BASE_RAMP_OPTIONS`); colours from `baseStepColors` / `rampStepColors`.
- **`heatmapLayout`** + **`<Heatmap>`** (`HEATMAP_DEFAULTS`, `HeatmapCell`, `HeatmapBand`, …): a grid pivoted from tidy data, one cell per row × column pair (missing pairs are empty cells), each with its value's step on a quantize scale; rows and columns in data order with `rowOrder` / `columnOrder`; `cellGap`, `rowLabelGap`, `columnLabelGap`, `steps`. Drawn in SVG; no colour in the layout (`stepColors`, `emptyFill`, `valueFill`).
- **Builder**: *Mapa de calor* (under Categorias). Channels Linhas, Colunas (text, UF, number or date; numbers and dates in ascending order) and Valor; options for the ramp (primary → variant or secondary → variant), its direction, the scale from zero or the minimum, values in the cells, legend values and manual row / column order; params *Faixas de cor* and *Espaço entre as células*. `ChannelReader.type`, `encoding/keys.ts` (`tickLabeller` moved there, `categoryKeys`), `pairStepColors`.
- **Builder**: filters. In the mapping step, *Filtrar dados* leaves out rows by the values of text or UF columns, one or more filters applying together. The spec gains `filters` (`{ column, exclude }[]`, set through `setFilters`; `setData` drops those whose column is gone or changed type), saved charts keep them, and `resolveChart` applies them first (`ReadyChart.filtered` counts the rows left out; a filter that leaves no row is an error). The chart options' value lists follow the filtered rows.
- **`lineSeriesLayout`**: `getPanel` splits the chart into stacked panels (small multiples), one per value, all on the same x axis. `panelOrder` puts panels first, `shareY` (default true) puts every panel on the same y domain, or, off, each on its own, and `panelGap` / `panelTitleHeight` join the spacing. The layout returns `panels` (`LineSeriesPanel`: plot `top`/`height`, its `yScale`, the `title` placement) and `isPaneled`; points stay in the layout's coordinates, so one `<LineSeries>` draws every panel. Each series has `name` and `panel`; with panels its `key` is `panel::name`.
- **Builder**: *Linhas* has an optional *Painéis* channel, plus the options *Mesma escala vertical em todos os painéis*, *Ordem dos painéis* (file or manual) and the param *Espaço entre os painéis*. Options take `whenMapped` (shown only while a channel has a column).
- **Builder**: *Linhas* has *Cor de cada série* (the ribbons' `colors` option), one entry per series name, so a series keeps its colour in every panel; a chosen colour paints the line and its markers take the far end of its pair (`partnerChoiceId`: step 7 of 8 → 1 of 8, a step in the first half → 8 of 8, a pillar colour ↔ its variant; the accent and neutrals keep their own), and *Automática* keeps the line colours (primary, the highlight in secondary). `colors` options take `automatic` (`byPosition` or `lines`).
- **Builder**: *Destacar o último valor à direita* (`END_VALUE_OPTION`, on by default) on the line charts (Linhas, Linhas com bolhas, Linhas com diferença) and on Fitas ranqueadas. Off, the last value is drawn like the series' other values; the series name stays on the right.
- **`rankedRibbonsLayout`**: `endValues` (default true). Off, the last column's values stay in their bands and the end label holds only the name (`RankedRibbonsEnd.value` is then absent).
- **`TabelaBarrasChart`** (*Tabela com barras*), with `TabelaBarrasColuna`, `TabelaBarrasLinha` and `tabelaBarrasSteps(columns, { total })`: one row per category, one column per measure, each cell a `CapsuleBar` on its column's own scale — for tables of measures in units that don't mix. Per-column `format` and dashed `reference`; `null` is written as *não informado*, never drawn as zero; an optional `total` row is written, not drawn; `sortBy` ranks by a column. Steps follow the columns — one stage per column (bringing it in, stepping the read ones back), then the whole table with the total; `stepLabel` gives each column its stage copy. Story (with Scrollytelling) and catalog card under *Comparar categorias*.
- **`BarrasRankingChart`**: `reference` and `referenceLabel` — a dashed line behind the bars (a parity, a target, an average), named under the last row; the scale stretches to keep it in view. Values get a background halo so the line never cuts through them. New story *Com referência*.
- **Theme**: palettes per eixo, exported from the package root — `eixo1Palette`, `eixo6Palette`, `eixoPalettes` (by eixo number), `EixoPalette`, plus the shared `basePalette` (`#FEFFFC`, `#F0F2F1`, `#ECEEED`) and `neutralPalette` (`#808679`, `#4D5148`, `#2D2E2B`, `#1C1C1C`), and `defaultEixo`.
- **`MapaMunicipiosChart`**: mosaic mode — `breaks` (+ `classLabels`) paints every municipality in its class on the theme's sequential ramp, with a legend; the state under the pointer reports how its municipalities split across the classes, `highlight` takes a state code, `top` defaults to 0, and the steps are `MAPA_CLASSES_STEPS`. Covers what `MosaicoMunicipalChart` did. New stories *Mosaico por classes* and *Mosaico em etapas*.
- Storybook: `cultnum-bg` background gets its own `--chart-*` preset, in base/neutral colours.
- **`MapaUfChart`**: categorical mode — `categories: MapaUfCategoria[]` (`label`, optional `color`) makes each `value` a category index; states carry only their code, and legend, tooltip and table name the category (`categoryLabel` heads the table). Without `color`, categories follow the ramp in order. `breaks` is now optional. New story *Categorias*.

### Removed (breaking)
- **Eixo 1**: the chart bases with a generic Cultura em Números counterpart — `AntesDepoisChart` (→ `LinhasAntesDepoisChart`), `CascataChart` (→ `BarrasCascataChart`), `ComposicaoChart` and `Eixo1RibbonChart` (→ `ColunasEmpilhadasChart`), `ConcentracaoChart` (→ `CurvaConcentracaoChart`), `CristasChart` (→ `CristasDensidadeChart`), `FaixaLinhasChart` (→ `LinhasComparadasChart`), `HexMapaUfChart` (→ `MapaHexagonalChart`), `HistomapChart` (→ `FaixasParticipacaoChart`), `LinhaProporcaoChart` (→ `LinhaParticipacaoChart`), `MatrizBolhasChart` (→ `BolhasMatrizChart`), `PequenosMultiplosChart` (→ `LinhasPaineisChart`), `MosaicoMunicipalChart` (→ `MapaMunicipiosChart` with `breaks`) — and `MatrizPontosChart`, with no replacement (its generic form was dropped too, below). Their exported types go with them.
- **Eixo 6 family**: `PontosPaineisChart` (*Matriz de pontos*), with `PontosPainel`, `PontosFatia` and `PONTOS_PAINEIS_STEPS`, its story and its catalog card. The chart won't be used.

### Changed (breaking)
- **`MapaHexagonalChart`** no longer draws its legend: `legend` and `legendText` are gone, and the map takes only the grid's height. **`MapaHexagonalLegenda`** is its own component, always in its own `<svg>` (`standalone`, `x`, `y` and `scale` are gone); place it beside or below the map and pass the copy as `texto` (its `aText`, `bText` and `referenceText` no longer follow the map's `aLabel`, `bLabel` and `referenceLabel`).
- **Builder colours**: the primary → variant and secondary → variant steps are always `SERIES_COLOR_STEPS` (8), evenly spaced, instead of one per series; `seriesColorChoices(theme)` drops its `steps` argument. A saved `gradient-i` / `secondaryGradient-i` keeps its id but may land on a different shade.
- **`<LineSeries>`**: `formatName` defaults to `series.name` (was `series.key`, which now carries the panel prefix when there are panels).
- **Theme**: the `tickLabel` role (axis ticks, legend entries) is `neutral[300]`, like body text (was `neutral[200]`).
- **`lineSeriesLayout`**: with `endLabels: false`, the series name is centred on the last point (it kept the offset for an end value that wasn't there).
- **Theme**: `DefaultTheme` (and every fallback that reads it) is Eixo 6 again, not Eixo 1.
- **Eixo 1 palette**: the accent is `#4ACA5D` (was `#68CF27`); `eixo1Cores.rampaVerde` is rebuilt around it on the same OKLab lightness steps (`#0F3D16 … #4ACA5D`), and `eixo1Tokens.colors.accent` / `colorGradients.accent` follow.
- **Colours**: white, black and greys hardcoded in the core primitives, the Eixo 6 charts and the print bases are now `basePalette` / `neutralPalette` — white → `base[100]`, light greys → `base[300]`/`base[200]`, mid greys → `neutral[100]`, subtitles → `neutral[200]`, text → `neutral[300]`, black → `neutral[400]`. `pickContrastInk` defaults to `base[100]` / `neutral[400]`.
- **Figuras**: `BarraRankingChart`, `BarraDivergenteChart`, `ColunaCategoriaChart` and `CoropletoUfChart` moved from the Eixo 1 bases to `figuras` — same names, props and exports, because the LPG bulletin prints with them. `eixo1Cores`, `eixo1Tokens`, `eixo1LayoutLegend` and `MalhaMunicipiosProjetada` stay exported.
- **`MapaMunicipiosChart`** no longer paints all 5,570 municipalities by class: the land stays neutral and only the `top` (default 10) largest values are highlighted — shape filled, numbered marker, ranked list beside or under the map. `breaks` and `classLabels` are gone; new props `names` (IBGE code → name), `top`, `valueLabel`, `ranking` and `zoomTo` (IBGE codes to frame, animated with `d3.interpolateZoom`; cuts instead under reduced motion). Its steps are now `MAPA_DESTAQUES_STEPS` (território → destaques → ranking); `MAPA_CLASSES_STEPS` stays for `MapaUfChart`.
- **`MapaHexagonalChart`**: `MAPA_HEXAGONAL_STEPS` grows from 3 to 8 stages: after the reference, one stage per region (Norte, Nordeste, Centro-Oeste, Sudeste, Sul) outlines it and dims the others. Hosts that hard-coded three sections need five more. No region is outlined by default any more — before, those where most units cleared the reference were; pass `emphasizedRegions` to outline some. `highlight` also accepts a region name.

### Fixed
- **`HoverLayer`**: the pointer is a hand, not a crosshair — the line charts now match the ones built on `HitTarget`.
- **Malha hexagonal** (`mapaUf`): the *Sul* label sat over SC/RS; it now sits to the left, above RS. Moves in `HexMapaUfChart` too.

### Storybook
- *Mapa por município*: new `Storytelling com zoom` story — text scrolls on one side while the map, sticky on the other, flies to each highlighted municipality.
- Sidebar organised by project: `Cultura em Números/{Catálogo por função, Primitivas, Gráficos}`, `PNAB/{Fundamentos, Átomos, Moléculas, Gráficos}` (the former `Design System`, `Atoms`, `Molecules`, `Charts`) and `LPG/Figuras` (the former `Charts/Figuras`). `Core/*` is now `Cultura em Números/Primitivas/*`. Story files moved to `src/stories/{cultura-em-numeros,pnab,lpg}/`. Story ids changed, so old Storybook links break.
- New `Cultura em Números/Catálogo por função`: the 20 charts grouped by the question they answer, each card linking to its docs page.
- Every Cultura em Números chart has a docs page (autodocs): what it shows, when to use it and when not to, data shape, steps and `highlight`, the import line, and the props table. The `Padrão` story is args-driven, so its controls work; every story has a description.
- `FrameProps` (`height`, `title`, `subtitle`, `source`) documented, for the props tables.

## [3.1.1] - 2026-10-20

### Security
- Dev dependencies updated to clear the Dependabot alerts: `vitest`, `@vitest/browser`, `@vitest/mocker`, `@vitest/browser-playwright` and `@vitest/coverage-v8` to 4.1.12; Storybook to 10.6.3; transitive `devalue` 5.9.4, `fast-uri` 3.1.9, `source-map-js` 1.2.2 and `brace-expansion` 2.1.7 / 5.0.12. `sprintf-js` (via `vite-plugin-dts` → `argparse`) has no patched release yet. None of these ship in `dist`.

### Fixed
- **`choroplethMap`**: `event.currentTarget` typed as `SVGPathElement`, for the newer `@types/d3-selection`.

## [3.1.0] - 2026-10-19

### Added
- **`FitasRanqueadasChart`** (*Fitas ranqueadas*), with `FITAS_RANQUEADAS_STEPS`: one ribbon per series running year to year, stacked by value with the largest on top, crossing where the ranking changes. Each year is a short plateau and the ribbons bend between years; gridlines mark the years (no baseline). The last year's value closes each ribbon in the right gutter with its name, like the end of a line, and is not repeated inside. Values inside the ribbons pick the light or the dark ink against the ribbon's colour and run into the bends while the text stays clear. New props: `valueLabels` (`'all'` or `'ends'`), `showTotals`, `ribbonGap` (space between ribbons, not the outline) and `breakBefore` (a methodological break such as RAIS: the years split and the ribbons cross the gap faded, as the lines cross it dashed). Story (with *Quebra da série*) and catalog card under *Composição*, in place of *Colunas com fitas*.
- **Core**: `rankedRibbonsLayout` (pure, with `RANKED_RIBBONS_DEFAULTS`) and the `RankedRibbons` component that draws it. Theme roles `totalLabel` (one size and one weight above `valueLabel`) and `ribbon` (outline and leader line).
- **Core utils**: `getGradientStops(count, colors)`, the stops `getGradientRamp` builds its gradients from.

## [3.0.0] - 2026-09-29

### Removed (breaking)
- **Eixo 1**: the 42 finished figures that carried the publication's data and copy (`TripeUfChart`, `PerfilCncChart`, `MetaRclChart`, `HistomapFederalChart`, `AgentesPorMunicipioChart`…), their JSON data, their stories and `fontes.ts`. They live in `cultura-em-numeros-eixo-1/data-vis`, the only place their numbers are kept up to date.
- **Eixo 1**: `loadMalhaMunicipiosProjetada`, `loadGestaoMunicipios2021` and the `GestaoMunicipios2021` / `GestaoMunicipioInstitucionalizacao` types, plus `public/data/eixo1/` (the 1.1MB municipal mesh and the 2021 template), which the build copied into `dist/`.

### Renamed (breaking)
- **Eixo 6**: the four interactive charts are named by form, not by topic, and take the publication's copy as props:

  | Before | After |
  |---|---|
  | `TrabalhadoresCulturaChart` | `LinhaParticipacaoChart` |
  | `SetoresComparadosChart` | `LinhasComparadasChart` |
  | `InformalidadeChart` | `LinhasDiferencaChart` |
  | `RacaCorChart` | `BolhasComparadasChart` |
  | `TrabalhadoresCulturaDatum` `{ year, workers, share }` | `LinhaParticipacaoDatum` `{ year, value, share }` |
  | `SetorAnoDatum` `{ group, year, workers }` | `LinhasComparadasDatum` `{ group, year, value }` |
  | `InformalidadeDatum` `{ group, year, rate }` | `LinhasDiferencaDatum` `{ group, year, value }` |
  | `RacaCorDatum` / `RacaCorScope` (`'EC' \| 'BR'`) | `BolhasComparadasDatum` / `BolhasComparadasScope` (`'grupo' \| 'referencia'`) |
  | `TRABALHADORES_CULTURA_STEPS`, `SETORES_STEPS`, `INFORMALIDADE_STEPS`, `RACA_COR_STEPS` | `LINHA_PARTICIPACAO_STEPS`, `LINHAS_COMPARADAS_STEPS`, `LINHAS_DIFERENCA_STEPS`, `BOLHAS_COMPARADAS_STEPS` (generic labels — pass your own copy) |

- **Eixo 6**: text the charts used to hardcode is now a prop with a neutral default — `LinhaParticipacaoChart` (`seriesLabel`, `valueLabel`, `shareLabel`, `shareIntro`, `shareSuffix`), `LinhasComparadasChart` (`valueLabel`, `othersLabel`), `LinhasDiferencaChart` (`measureLabel`, `gapIntro`), `BolhasComparadasChart` (`categoryLabel`; `scopeLabels` keys are now `grupo` / `referencia`). To keep the old look, pass the old copy.
- **Eixo 6**: defaults no longer assume the publication. `breakYear` is optional (no break unless given; `createBreakScale` defaults to none); `featured` / `baseline` default to the first / second group in `data`; `BolhasComparadasChart.excluded` defaults to `[]`.
- **Eixo 6**: removed `parseTrabalhadoresCultura`, `parseSetores`, `parseInformalidade`, `parseRacaCor`, their `load*` counterparts, `RAIS_BREAK_YEAR`, `SETOR_DESTAQUE`, `INFORMALIDADE_DESTAQUE`, and `public/data/eixo6/` (the publication's CSVs, which the build copied into `dist/`). Reading those files into the chart types is the host's job now, like Eixo 1's data.

### Added
- **Eixo 6 family**: `BarrasRankingChart` (+ `BarrasRankingDatum`, `BARRAS_RANKING_STEPS`) — the ranking redone in the reference style: one `CapsuleBar` per category from a shared zero, largest first, value past the tip, name in a gutter whose rows grow with wrapped names; tooltip with value and share of total, whole-row keyboard/pointer targets, accessible table, `step` (bars → values) and `highlight`. Replaces the `Barra de ranking` story; the print-scale `BarraRankingChart` base stays exported for existing figures.
- **Eixo 6 family**: `BarrasDivergentesChart` (+ `BarrasDivergentesDatum`, `BARRAS_DIVERGENTES_STEPS`) — the diverging bars redone in the reference style: two `CapsuleBar`s per category from a shared zero on one scale, both sides in the default bar gradient unless `sideColors` says otherwise, side names above each half, zero placed where the longest left bar ends so a small side leaves no empty half. Steps: right side → left side → values. Replaces the `Barra divergente` story; the print-scale `BarraDivergenteChart` base stays exported.
- **Eixo 6 family**: `LinhasAntesDepoisChart` (+ `LinhasAntesDepoisDatum`, `LINHAS_ANTES_DEPOIS_STEPS`) — "antes e depois" redone in the reference style: one `Dumbbell` per category over faint grid columns and a bottom axis, values outside each pair (swapping sides when the value fell), legend with dot keys, tooltip with both values and the signed change. Steps: before → change → values. Replaces the `Antes e depois` story; the print-scale eixo1 `AntesDepoisChart` stays exported.
- **Eixo 6 family**: the rest of the Cultura em Números charts redone in the reference style, each with tooltip, keyboard targets, accessible table, `step` and `highlight`; the print-scale eixo1 bases stay exported:
  - `ColunasEmpilhadasChart` — stacked `CapsuleStack` columns; `normalize` (composition, with `spans`), `rank` + `ribbons` (ribbon chart). Replaces the *Coluna por categoria*, *Composição* and *Ribbon* stories.
  - `LinhasComparadasChart` gains `colorBy: 'series'` and `formatValue`, and ticks on the measured years. Replaces *Faixa de linhas* (story *Linhas por série*).
  - `LinhasPaineisChart` — small multiples with a shared reference. Replaces *Pequenos múltiplos*.
  - `CurvaConcentracaoChart` — Lorenz curve with marks. Replaces *Concentração*.
  - `FaixasParticipacaoChart` — histomap with reading blocks. Replaces *Histomap*.
  - `BolhasMatrizChart`, `PontosPaineisChart`, `CristasDensidadeChart`. Replace *Matriz de bolhas*, *Matriz de pontos*, *Cristas*.
  - `MapaUfChart`, `MapaMunicipiosChart`, `MapaHexagonalChart`. Replace *Coroplético por UF*, *Mosaico municipal*, *Mapa hexagonal*.
  - *Linha e proporção* is the same form as `LinhaParticipacaoChart` (line + share bubbles), so its story was dropped rather than duplicated.
- **core**: `CapsuleStack` — a `CapsuleBar` split into segments, the round tip belonging to the whole stack. Story in `Core/CapsuleStack`.
- **core**: `HitTarget` takes `d` (+ `transform`) for a path target — a map region answering over its own outline.
- **Eixo 6 family**: `BarrasCascataChart` (+ `BarrasCascataDatum`, `BARRAS_CASCATA_STEPS`) — the waterfall redone in the reference style: vertical `CapsuleBar`s, stocks standing on zero and changes floating on the running total (losses hang, reversed), clipped to their exact interval; dashed connectors carry the running total; no y axis, values past each tip and the closing stock emphasised in the accent; `detail` lines under a name; per-step `fill`. Steps: opening stock → changes → closing stock. Replaces the `Cascata` story; the print-scale eixo1 `CascataChart` stays exported.
- **core**: `Dumbbell` — two values joined by the line charts' thick round-capped stroke, the ordinary marker on the start and the accent, larger dot on the end; any direction; all defaults from the theme. Story in `Core/Dumbbell`.
- **Eixo 6 family**: `LegendItem.dot` draws a legend key as a dot.
- **core**: `CapsuleBar` takes `reverse`, growing leftwards (or downwards) from its base.
- **core**: `HitTarget` takes `width`/`height` for a rect target (a whole bar row) besides the default circle.
- **core**: `CapsuleBar` — the Cultura em Números bar: flat base, round tip, a gradient brightening toward the tip (theme `primaryVariant` → `primary`) and a dot concentric with the tip, echoing the line markers. Horizontal or vertical; a bar shorter than its cap is clipped at the base into a sliver, never inflated. Story in `Core/CapsuleBar`.
- **Eixo 1**: `eixo1Cores` and `eixo1Tokens` namespaces and `eixo1LayoutLegend`, so figures built on the bases outside this package use the same palette, type scale and legend layout.

### Unchanged
- The 18 Eixo 1 bases and the `figuras` bases keep their names and props.

### Storybook
- Every Cultura em Números chart has a story in one flat `Cultura em Números/*` folder (`src/stories/cultura-em-numeros/`), named by chart form ("Linhas com diferença", "Bolhas comparadas", "Cascata"…) and fed generic, illustrative data — no split by eixo, no publication copy. The Eixo 6 charts are the reference: their stories show the static chart, the step-by-step reveal and the scrollytelling wiring. The municipal mesh used by the `MosaicoMunicipalChart` story sits next to them and is not shipped.

## [1.0.30] - 2026-09-02

### Added
- **shapeFactory**: new `generateRoundedRect()` utility to generate an SVG path for a rectangle rounded on a single side (`top` | `right` | `bottom` | `left`).
- **Theme**: new `missing` style block on `ChartTheme` (fill, opacity, stroke, strokeWidth, strokeDasharray) to represent missing data points, with a new `MissingStyle` type.
- **Circle** marker: new `strokeDasharray` prop, also added to the shared `CommonShapeProps` type.
- New `textures` dependency (`^1.2.3`), with hand-written type declarations added at `src/lib/types/textures.d.ts`.

### Changed
- **Theme tokens**: pillar 1 palette colors updated (primary, primaryVariant, secondary, secondaryVariant, accent); new `spacing` steps `xs` (4), `xl` (24), `xxl` (32), `xxxl` (48) and `lg` increased from 14 to 16; `strokeWidth` scale reduced (xs 2.5→1, sm 4→1.5, md 8→2, lg 12→2.5) for publication compliance.
- **Theme**: default per-pillar `text.fill` changed from `neutral[200]` to `neutral[300]`.
- **formatCompactNumber**: suffixes changed from "B"/"M" to " bi"/" mi" (pt-BR), for publication compliance.

## [1.0.29] - 2026-08-19

### Added
- **format**: new `core/format` module — `formatLocale` (d3 pt-BR locale: "." thousands, "," decimal, "R$" currency) plus `formatCompactNumber` and `parseFormattedNumber` utilities, re-exported from `theme`/`core`.
- **Text**: new `suffix` / `suffixScale` / `suffixXOffset` / `suffixYOffset` props to render a smaller trailing tspan (e.g. a unit) next to wrapped text.
- **Theme**: `pillarPalettes` gained `primaryVariant`/`secondaryVariant` colors; `Tokens` and all theme types are now re-exported from `theme/index`.

### Changed
- **Theme tokens**: `fontSize` gained `xs` (9) and `sm` moved to 10.5; base/neutral palette values updated; `spacing` gained `none`/`sm`/`md`/`lg` steps; `strokeWidths` renamed to `strokeWidth` with an `xs`/`sm`/`md`/`lg` scale.
- **Theme**: default marker circle fill now uses `pillarPalette.primaryVariant` instead of a computed `d3.color().darker()`; grid `strokeWidth` reduced 3→1.5; text `lineHeight` now resolves through the theme cascade (default `1.1em`) instead of a hardcoded prop default; `DefaultTheme` now resolves pillar 1 instead of pillar 6.
- **Markers**: snippet props `datum`/`index` merged into a single `data` prop.

### Fixed
- CI: publish workflow restores `registry-url` in `setup-node` so the OIDC trusted-publishing handshake completes (publish was failing with `ENEEDAUTH`).

## [1.0.28] - 2026-07-31

### Added
- **RibbonChart**: new chart — stacked columns whose series reorder by value within each category, connected across columns by a ribbon so a rank change reads as a crossing. Built on the core primitives (`Chart`, `Axis`, `Bar`, `Text`); segment gaps are reserved in the scale range rather than the domain so pixel gaps don't shift the Y axis. Values render inside their column and fall back to a leader-line callout (new `utils/callouts` `placeCallouts` + `core/components/annotation/ValueCallout`) when a segment is too small.
- **LegendChips**: new legend molecule — a continuous strip of color-filled chips with rounded end caps only, for layouts where `Legend`'s per-item spacing doesn't fit.

### Changed
- npm publish now authenticates via GitHub Actions' own OIDC (Trusted Publishing) instead of a `NPM_TOKEN` secret that was never set (publish was failing with `ENEEDAUTH`); also fixes `package.json`'s `repository.url`, which pointed at the wrong org and would have broken provenance generation.
- Storybook dependencies updated.

## [1.0.27] - 2026-07-31

### Added
- **core**: primitives layer completed — `Chart` (responsive container driven by theme margins, exposing resolved dimensions to a children snippet), `GridRows` (mirroring `GridColumns`), `Bar`/`BarStack`/`BarGroup` (both orientations, with a geometry snippet), `Arc`, `AreaPath`, and `Legend` (row/column layout with a custom-item snippet, exported as `ChartLegend` to avoid clashing with the legacy atom).
- **Theme**: gained `bar`/`area`/`arc`/`legend` styles, a default margin, and a categorical palette derived from the pillar colors, plus `getCategoricalColor` for per-series assignment.
- `LineChart`, `VerticalBarChart`, `HorizontalBarChart`, `VerticalStackedBarChart`, `HorizontalStackedBarChart` and `LegendBar` rebuilt on the core primitives instead of `ChartFrame`/the atoms layer. Existing props are unchanged, but each chart gains optional `width`/`responsive`/`theme`, and the stacked charts gain a configurable `margin`. Theme-driven defaults now apply when colors aren't passed explicitly: series colors default to the categorical palette, bars lose their black outline and gain 2px corners, and grids render solid instead of dashed.

### Fixed
- `useAxis`: band scales no longer fall back to a stringified `[object Undefined]` tick label, and no longer receive a numeric `numTicks` that silently thinned a 27-state axis down to 9 labels — tick count now defaults per scale type.
- `AxisRenderer`: tick label anchors now follow the axis orientation instead of always centering, fixing overlap on long left-axis category names.
- `Text` no longer leaks its own `text` prop through to the DOM as an invalid attribute.
- `getStringWidth` no longer throws when measuring styled text (was passing a CSS string to `Object.assign`, which fails on `CSSStyleDeclaration`'s read-only indexed properties) — measurements had been silently falling back to character-count estimates.
- `GridColumns` now forwards `strokeOpacity`.
- `Palette.number` type now matches the neutral ramp `semantic.ts` actually populates.

### Internal
- CI: added the missing build/publish workflows, so the "Build" and "Version bump" status checks required by the `protect-main` ruleset are actually reported (PRs had been stuck blocked without them).

## [1.0.26] - 2026-07-27

### Added
- **core**: foundational primitives layer started — `Svg`, `Group`, `Text`, `Theme`, `Axis`/`AxisRenderer`/`Ticks`, `GridColumns`, `Circle`/`Marker`/`MarkerCircle`/`Markers`, `Line`/`LinePath`, plus supporting hooks (`useAxis`, `useText`) and utils (`coerceNumber`, `getLabelTransform`, `getScaleBandwidth`, `getStringWidth`, `getTicks`, `memoize`, `setNumberOrNumberAccessor`, `shapeFactory`).
- New theme system for the core layer (`theme/context`, `theme/semantic`, `theme/tokens`, `theme/types`, `theme/utils`) driving the primitives above.
- General Sans variable typeface ingested (regular + italic), plus the PNAB and PNAB-simples logos.

## [1.0.25] - 2026-06-26

### Added
- **StateFlag**: BR (Brasil) national flag added alongside the existing state flags.

## [1.0.24] - 2026-06-25

### Changed
- **AnnotationBox**, **SimpleBox**, **EnterpriseSilhouette**: corners squared off (`rx` 0), for consistency with the new visual language.
- In-progress corner-radius adjustments to `BigNumber`, `EqualSign`, `RadialChart`, `TreemapChart` and `ChartFrame`.

## [1.0.23] - 2026-06-22

### Changed
- Typography: Rawline is now the default font family across all charts (`typography.fontFamily` and `chartValueFontFamily` in `tokens.ts`), replacing Inter (axes/legends/UI) and Space Grotesk (values) — including hardcoded Space Grotesk usages in `ChoroplethMap`, `Tooltip` and `TierSmallMultiples`. Standardizes chart typography on the Brazilian Federal Government's official typeface for InDesign-consistent layouts.

## [1.0.22] - 2026-06-08

### Changed
- **BigNumber**: now renders as `<svg>` for native export support; new `subtitle` prop (centered text below the number), `labelColor` and `subtitleColor` props (default black), and `width` prop for SVG dimensions.

## [1.0.21] - 2026-05-28

### Fixed
- **DonutChart**: legend now wraps to 2 rows when there are more than 3 items, and `outerR` no longer overflows the chart bounds.

## [1.0.20] - 2026-05-28

No functional changes (version bump only).

## [1.0.19] - 2026-05-28

### Changed
- **DonutChart**: legend switches to a column layout when there are more than 3 items.

### Fixed
- **HeatMap**: gradient legend render guarded until `innerWidth` is available (was rendering before layout was ready).

## [1.0.18] - 2026-05-27

### Changed
- **DonutChart**, **PictogramChart**, **PieChart**: legend centered horizontally within the chart.

### Fixed
- `downloadSvg`: now works inside sandboxed iframes (e.g. Storybook) by targeting `window.top` when available.
- `SvgExportDecorator`: migrated from `<slot />` to a `children` snippet (Svelte 5).

## [1.0.16] - 2026-05-27

### Added
- **EnterpriseSilhouette**: new stepped office-building silhouette component (window grid + 5 CNPJ-themed annotation boxes), exported from `src/lib/index.ts`.

### Changed
- **BodySilhouette**: replaced the face-profile silhouette with a front-facing body figure (scaled 0.80×, positioned left) alongside 5 PPE annotation boxes.

## [1.0.15] - 2026-05-26

### Changed
- **AnnotationBox**: box width is now capped at `innerWidth / 2` by default when `innerWidth` is provided, preventing overflow on smaller viewports. Text (title and subtitle) automatically word-wraps to fit within the box using canvas-based measurement. A new `maxBoxWidth` prop allows explicit override of the cap.

## [1.0.14] - 2026-05-26

### Changed
- **PyramidChart**: restored Space Grotesk font family; refactored label placement with smarter positioning and axis labels.

## [1.0.13]

### Added
- **EqualSign**: new atom component.
- **AnnotationBox**: new `fullWidth` prop to stretch the box to the right edge of the inner chart area.

## [1.0.12]

### Added
- **AnnotationBox**: new `showTitle` prop to toggle title visibility.

## [1.0.10]

### Fixed
- `dist/index.d.ts` type generation.

## [1.0.9]

### Added
- **DivergingBarChart**: new `marginLeft` prop.
