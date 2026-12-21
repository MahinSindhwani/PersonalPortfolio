export const CELL_WIDTH = 10;
export const CELL_HEIGHT = 16;
export const FIELD_FONT = '12px "IBM Plex Mono", monospace';
export const GLOW_RADIUS = 100;

const RAMP = ' .:-=+*#%@';
const NOISE_SEED = 7;
const NOISE_SCALE_X = 0.006;
const NOISE_SCALE_Y = 0.009;
const NOISE_OFFSET_X = 11;
const NOISE_OFFSET_Y = 4;
const BASE_STRENGTH = 0.16;
const GLOW_STRENGTH = 0.4;
const GLOW_FLOOR = 0.35;
const MAX_ALPHA = 0.55;
const MIN_ALPHA = 0.012;
const DENSER_THRESHOLD = 0.25;
const DENSER_STEPS = 2;

export interface Cell {
  x: number;
  y: number;
  value: number;
  glyph: number;
}

export interface Field {
  cells: Cell[];
  columns: number;
  rows: number;
}

export interface Glow {
  x: number;
  y: number;
  strength: number;
}

export interface Region {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const PERMUTATION = createPermutation(NOISE_SEED);

function createPermutation(seed: number): Uint8Array {
  const values = Array.from({ length: 256 }, (_, index) => index);
  let state = seed;
  for (let i = values.length - 1; i > 0; i--) {
    state = (state * 16807) % 2147483647;
    const j = state % (i + 1);
    [values[i], values[j]] = [values[j], values[i]];
  }
  const table = new Uint8Array(512);
  for (let i = 0; i < table.length; i++) table[i] = values[i & 255];
  return table;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function latticeValue(x: number, y: number): number {
  return PERMUTATION[(PERMUTATION[x & 255] + y) & 511] / 255;
}

function valueNoise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = smoothstep(x - xi);
  const v = smoothstep(y - yi);
  const a = latticeValue(xi, yi);
  const b = latticeValue(xi + 1, yi);
  const c = latticeValue(xi, yi + 1);
  const d = latticeValue(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fractalNoise(x: number, y: number): number {
  return valueNoise(x, y) * 0.6 + valueNoise(x * 2.1, y * 2.1) * 0.28 + valueNoise(x * 4.3, y * 4.3) * 0.12;
}

function glyphForValue(value: number): number {
  return Math.min(RAMP.length - 1, Math.max(1, Math.floor(value * value * 11)));
}

export function buildField(width: number, height: number): Field {
  const columns = Math.ceil(width / CELL_WIDTH);
  const rows = Math.ceil(height / CELL_HEIGHT);
  const cells: Cell[] = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = column * CELL_WIDTH;
      const y = row * CELL_HEIGHT;
      const value = fractalNoise(x * NOISE_SCALE_X + NOISE_OFFSET_X, y * NOISE_SCALE_Y + NOISE_OFFSET_Y);
      cells.push({ x, y, value, glyph: glyphForValue(value) });
    }
  }
  return { cells, columns, rows };
}

function glowAmount(cell: Cell, glow: Glow): number {
  if (glow.strength === 0) return 0;
  const dx = cell.x + CELL_WIDTH / 2 - glow.x;
  const dy = cell.y + CELL_HEIGHT / 2 - glow.y;
  const distance = Math.hypot(dx, dy);
  if (distance >= GLOW_RADIUS) return 0;
  return (1 - distance / GLOW_RADIUS) ** 2 * GLOW_STRENGTH * glow.strength;
}

export function glowRegion(glow: Glow): Region {
  return {
    left: glow.x - GLOW_RADIUS,
    top: glow.y - GLOW_RADIUS,
    right: glow.x + GLOW_RADIUS,
    bottom: glow.y + GLOW_RADIUS,
  };
}

export function mergeRegions(a: Region, b: Region): Region {
  return {
    left: Math.min(a.left, b.left),
    top: Math.min(a.top, b.top),
    right: Math.max(a.right, b.right),
    bottom: Math.max(a.bottom, b.bottom),
  };
}

export function drawFieldRegion(
  context: CanvasRenderingContext2D,
  field: Field,
  color: string,
  glow: Glow,
  region: Region,
) {
  const firstColumn = Math.max(0, Math.floor(region.left / CELL_WIDTH));
  const lastColumn = Math.min(field.columns - 1, Math.floor(region.right / CELL_WIDTH));
  const firstRow = Math.max(0, Math.floor(region.top / CELL_HEIGHT));
  const lastRow = Math.min(field.rows - 1, Math.floor(region.bottom / CELL_HEIGHT));
  if (firstColumn > lastColumn || firstRow > lastRow) return;

  const left = firstColumn * CELL_WIDTH;
  const top = firstRow * CELL_HEIGHT;
  context.clearRect(left, top, (lastColumn + 1) * CELL_WIDTH - left, (lastRow + 1) * CELL_HEIGHT - top);
  context.font = FIELD_FONT;
  context.textBaseline = 'top';
  context.fillStyle = color;

  for (let row = firstRow; row <= lastRow; row++) {
    for (let column = firstColumn; column <= lastColumn; column++) {
      const cell = field.cells[row * field.columns + column];
      const lit = glowAmount(cell, glow);
      const alpha = Math.min(MAX_ALPHA, cell.value * cell.value * BASE_STRENGTH + lit * (GLOW_FLOOR + cell.value));
      if (alpha < MIN_ALPHA) continue;
      const glyph = lit > DENSER_THRESHOLD ? Math.min(RAMP.length - 1, cell.glyph + DENSER_STEPS) : cell.glyph;
      context.globalAlpha = alpha;
      context.fillText(RAMP[glyph], cell.x, cell.y);
    }
  }
  context.globalAlpha = 1;
}
