/**
 * Categorical series colours drawn from the platform theme. Ordered so that
 * adjacent series stay distinguishable at small sizes and in greyscale.
 */
export const seriesColors = [
  '#d97757', // primary container — warm terracotta
  '#446645', // tertiary — deep green
  '#3d5f77', // info — slate blue
  '#9a6413', // warning — amber
  '#99462a', // primary — burnt sienna
  '#88726c', // outline — warm grey
  '#779b76', // tertiary container — sage
  '#615e58', // secondary — stone
];

export const gridColor = '#e7e2da';
export const axisTextColor = '#615e58';

/** Sequential ramp for the engagement heatmap, low → high. */
export const heatRamp = [
  '#faf5f2',
  '#f6e3d9',
  '#f2cdbb',
  '#ecb298',
  '#e29677',
  '#d97757',
  '#c05f3f',
  '#99462a',
];

export function heatColor(value: number, max: number) {
  if (max <= 0) return heatRamp[0];
  const index = Math.min(heatRamp.length - 1, Math.floor((value / max) * heatRamp.length));
  return heatRamp[index];
}

/** Single-hue ramp for ordered stages (funnels), light to dark. */
export const funnelRamp = ['#e29677', '#d97757', '#c86343', '#b45334', '#a34a2e', '#99462a'];
