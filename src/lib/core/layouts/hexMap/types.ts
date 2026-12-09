import type { ScaleLinear, ScaleQuantize, ScaleThreshold } from "d3";
import type {
  LabelPlacement,
  LayoutBox,
  LayoutItem,
  LineSegment,
  Point,
  ValueAccessor,
} from "../types";

export type BrazilianRegion = "N" | "NE" | "CO" | "SE" | "S";

/** @deprecated use the shared `Point`. */
export type Point2D = Point;

export type GridCoordinate = {
  col: number;
  row: number;
};

export type UFTile = GridCoordinate & {
  ufCode: string;
  region: BrazilianRegion;
};

export type RegionLayoutOffset = {
  region: BrazilianRegion;
  dx: number;
  dy: number;
};

export type MapTile = {
  ufCode: string;
  region: BrazilianRegion;
  /** Centre of the hexagon, in plotting-area coordinates. */
  position: Point;
};

// -----------------------------------------------------------------------------
// Base Layout
// -----------------------------------------------------------------------------

export type BaseLayoutConfig<D> = {
  /** Hexagon radius (centre to vertex). */
  radius: number;
  /** How far regions are pulled apart, as a share of the radius. Default 0. */
  offsetK?: number;
  getUf: (d: D) => string;
};

/** A datum placed on its UF tile. `key` is the UF code. */
export type BaseLayoutDatum<T> = MapTile & LayoutItem<T>;

/** `width` / `height`: bounding box of every tile (independent of the data). */
export type BaseLayout<T> = LayoutBox & {
  tiles: Map<string, MapTile>;
  data: BaseLayoutDatum<T>[];
  pathData: string;
};

// -----------------------------------------------------------------------------
// Twin Bars Layout
// -----------------------------------------------------------------------------

export type TwinBarsSpacing = {
  barWidth: number;
  barGap: number;
  /** Bars' base, below the tile centre, as a share of the radius. */
  barBaseRatio: number;
  /** Tallest bar, as a share of the radius. */
  barHeightRatio: number;
  /** How far the threshold line runs past the bars on each side. */
  thresholdOverhang: number;
  /** Gap between the bars' base and their value labels. */
  valueLabelGap: number;
  /** Horizontal inset of the UF name from the tile's top-left corner. */
  nameLabelInset: number;
  /** Where that corner sits, as a share of the hex radius from the centre. */
  nameCornerRatio: number;
};

/** @deprecated use `TwinBarsSpacing`. */
export type TwinBarsLabelSpacing = Pick<
  TwinBarsSpacing,
  "valueLabelGap" | "nameLabelInset" | "nameCornerRatio"
>;

export type TwinBarsLayoutConfig<D> = BaseLayoutConfig<D> &
  Partial<TwinBarsSpacing> &
  ValueAccessor<D> & {
    getType: (d: D) => string;
    /** Types listed here come first, in this order; the rest follow as in the data. */
    typeOrder?: readonly string[];
    /** Values above it get a second (overflow) segment and a threshold line. */
    threshold?: number;
  };

export type TwinBarSegment = {
  y: number;
  height: number;
};

export type ThresholdLine = LineSegment;

/** Tile-local. `index`: position in its tile; `typeIndex`: position of its type in `layout.types`. */
export type TwinBarItem<T> = Point &
  LayoutItem<T> & {
    type: string;
    typeIndex: number;
    value: number;
    width: number;
    height: number;
    segments: TwinBarSegment[];
    isOverThreshold: boolean;
    /** Under the bar's base, tile-local. */
    label: LabelPlacement;
  };

export type TwinBarDatum<T> = MapTile & {
  key: string;
  index: number;
  bars: TwinBarItem<T>[];
  totalWidth: number;
  origin: Point;
  threshold?: ThresholdLine;
  /** UF name in the tile's top-left corner, tile-local. */
  nameLabel: LabelPlacement;
  data: T[];
};

export type TwinBarsLayout<T> = LayoutBox & {
  tiles: Map<string, MapTile>;
  pathData: string;
  /** Every type in the data, in drawing order. */
  types: string[];
  /** UF name in a tile's top-left corner, tile-local (the same on every tile). */
  nameLabel: LabelPlacement;
  yScale: ScaleLinear<number, number>;
  thresholdHeight: number;
  data: TwinBarDatum<T>[];
};

// -----------------------------------------------------------------------------
// Choropleth Layout
// -----------------------------------------------------------------------------

/** A colour ramp cut into steps: see `choroplethStepColors`. */
export type ChoroplethColorConfig = {
  colors: [string, string, string];
  steps?: number;
  mode?: "lab" | "lch" | "rgb" | "hsl";
};

export type ChoroplethSpacing = {
  /** Gap between the tile centre and the UF name (above it). */
  nameLabelGap: number;
  /** Gap between the tile centre and the value (below it). */
  valueLabelGap: number;
};

/** @deprecated use `ChoroplethSpacing`. */
export type ChoroplethLabelSpacing = ChoroplethSpacing;

export type ChoroplethLayoutConfig<D> = BaseLayoutConfig<D> &
  Partial<ChoroplethSpacing> &
  ValueAccessor<D> & {
    /** Number of colour steps the domain is cut into. Default 7. Ignored with `breaks`. */
    steps?: number;
    /**
     * Ascending lower bounds of every step above the first: steps at chosen cut
     * points instead of equal slices of the domain. Gives `breaks.length + 1` steps.
     */
    breaks?: readonly number[];
    /** Default: the extent of the data. */
    domain?: [number, number];
  };

export type ChoroplethDatum<T> = BaseLayoutDatum<T> & {
  value: number;
  /** Its colour step, 0 = the lowest. Colours belong to the component. */
  step: number;
  /** UF name above the centre and value below it, tile-local. */
  labels: { name: LabelPlacement; value: LabelPlacement };
};

export type ChoroplethLayout<T> = LayoutBox & {
  tiles: Map<string, MapTile>;
  pathData: string;
  steps: number;
  /** Equal slices of the domain, or a threshold scale with `breaks`. */
  stepScale: ScaleQuantize<number> | ScaleThreshold<number, number>;
  domain: [number, number];
  /** UF name on a tile without data, tile-local. */
  emptyLabel: LabelPlacement;
  data: ChoroplethDatum<T>[];
};

// -----------------------------------------------------------------------------
// Categorical Layout
// -----------------------------------------------------------------------------

export type CategoricalLayoutConfig<D> = BaseLayoutConfig<D> & {
  getCategory: (d: D) => string;
  /** Categories listed here come first, in this order; the rest follow as in the data. */
  categoryOrder?: readonly string[];
};

export type CategoricalDatum<T> = BaseLayoutDatum<T> & {
  category: string;
  /** Position of its category in `layout.categories`. Colours belong to the component. */
  categoryIndex: number;
  /** UF name at the centre, tile-local. */
  labels: { name: LabelPlacement };
};

export type CategoricalLayout<T> = LayoutBox & {
  tiles: Map<string, MapTile>;
  pathData: string;
  /** Every category, in drawing order — `categoryOrder` first, even when no UF has it. */
  categories: string[];
  /** How many UFs fall in each category, in the order of `categories`. */
  counts: number[];
  /** UF name on a tile without data, tile-local. */
  emptyLabel: LabelPlacement;
  data: CategoricalDatum<T>[];
};
