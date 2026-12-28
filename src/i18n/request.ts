import { locale as rootLocale } from 'next/root-params';
import { getRequestConfig } from 'next-intl/server';
import { toLocale } from './util';

export default getRequestConfig(async ({ locale }) => {
  const resolved = toLocale(locale ?? (await rootLocale()));

  return {
    locale: resolved,
    timeZone: 'Asia/Seoul',
    messages: (await import(`./messages/${resolved}.json`)).default,
  };
});
