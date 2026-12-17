import { defineRouting } from 'next-intl/routing';
import { DEFAULT_LOCALE, LOCALES } from './const';

export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
