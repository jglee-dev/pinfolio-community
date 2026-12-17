import { getRequestConfig } from 'next-intl/server';
import { toLocale } from './util';

export default getRequestConfig(async ({ locale }) => {
  const resolved = toLocale(locale);

  return {
    locale: resolved,
    messages: (await import(`../messages/${resolved}.json`)).default,
  };
});
