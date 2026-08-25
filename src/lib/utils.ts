import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * The theme replaces Tailwind's default type scale with named steps
 * (`text-body-sm`, `font-headline-lg`, …). tailwind-merge cannot infer those,
 * and would otherwise read `text-body-sm` as a text *colour* and drop it when
 * a real colour is present. Teaching it the scale keeps both classes alive.
 */
const typeScale = [
  'display-lg',
  'display-sm',
  'headline-lg',
  'headline-sm',
  'body-lg',
  'body-sm',
  'label-caps',
  'code',
];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: typeScale }],
      'font-family': [{ font: typeScale }],
    },
  },
});

/** Merge conditional class names with Tailwind conflict resolution. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 12482 -> "12,482" */
export function formatNumber(value: number) {
  return new Intl.NumberFormat('en-US').format(value);
}

/** 12482 -> "12.5K" — for tight spaces like axis labels and tiles. */
export function compactNumber(value: number) {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

/** 184300 -> "$184,300" */
export function formatCurrency(value: number, fractionDigits = 0) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

/** 4.2 -> "+4.2%" / -0.5 -> "-0.5%" */
export function formatDelta(value: number) {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

/** "2026-08-21" -> "Aug 21, 2026" */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/** "2026-08-21" -> "Aug 21" */
export function formatShortDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Human-readable distance from `iso` to `now`, e.g. "3d ago" / "in 2w".
 * `now` is injected so the mock dataset renders deterministically.
 */
export function relativeTime(iso: string, now: Date) {
  const then = new Date(iso.length > 10 ? iso : `${iso}T00:00:00`).getTime();
  const diffMs = then - now.getTime();
  const abs = Math.abs(diffMs);
  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;

  const [value, unit] =
    abs < hour
      ? [Math.round(abs / minute), 'm']
      : abs < day
        ? [Math.round(abs / hour), 'h']
        : abs < week * 4
          ? [Math.round(abs / day), 'd']
          : [Math.round(abs / week), 'w'];

  const stamp = `${Math.max(value, 1)}${unit}`;
  return diffMs < 0 ? `${stamp} ago` : `in ${stamp}`;
}

/** "Priya Raghavan" -> "PR" */
export function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/** Stable 0..n-1 bucket from a string, so avatars keep the same tint. */
export function hashIndex(seed: string, buckets: number) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 100_000;
  }
  return hash % buckets;
}
