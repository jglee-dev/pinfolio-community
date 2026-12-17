import { DEFAULT_LOCALE, LOCALES } from './const';
import { type Locale } from './routing';

export const hasLocale = (locale: string): locale is Locale => (LOCALES as readonly string[]).includes(locale);
export const toLocale = (locale: string | null | undefined): Locale => (locale && hasLocale(locale) ? locale : DEFAULT_LOCALE);
