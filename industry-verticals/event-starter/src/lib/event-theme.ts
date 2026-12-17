import { EventSettings } from './event-settings';

export const DEFAULT_PRIMARY = '#334155';
export const DEFAULT_ACCENT = '#0f766e';

/** Accepts #rgb and #rrggbb only: the value ends up in a style element. */
export const toHexColor = (value: string | undefined, fallback: string): string => {
  const match = value?.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!match) {
    return fallback;
  }
  const hex = match[1].toLowerCase();
  return `#${hex.length === 3 ? [...hex].map((char) => char + char).join('') : hex}`;
};

const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5]
    .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Black or white, whichever is easier to read on the color. */
export const readableOn = (hex: string): string => (luminance(hex) > 0.179 ? '#111827' : '#ffffff');

export const getThemeCss = (settings: EventSettings): string => {
  const primary = toHexColor(settings.PrimaryColor?.value, DEFAULT_PRIMARY);
  const accent = toHexColor(settings.AccentColor?.value, DEFAULT_ACCENT);

  return `:root{--event-primary:${primary};--event-on-primary:${readableOn(
    primary
  )};--event-accent:${accent};--event-on-accent:${readableOn(accent)}}`;
};
