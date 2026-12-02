import type { Copy, Locale } from './types';
import { en } from './en';
import { de } from './de';

export type { Copy, Locale };

const copies: Record<Locale, Copy> = { en, de };

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'de';
}

export function getCopy(locale: string | undefined): Copy {
  return isLocale(locale) ? copies[locale] : en;
}

/** English stays at `/` so the existing URL remains the default. */
export function homePath(locale: Locale): string {
  return locale === 'de' ? '/de/' : '/';
}
