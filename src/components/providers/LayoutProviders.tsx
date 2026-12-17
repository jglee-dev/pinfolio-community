import { QueryProvider } from '@/lib/tanstack/QueryProvider';
import { NextIntlClientProvider } from 'next-intl';

type LayoutProvidersProps = {
  children: React.ReactNode;
};

export async function LayoutProviders({ children }: LayoutProvidersProps) {
  return (
    <NextIntlClientProvider>
      <QueryProvider>{children}</QueryProvider>
    </NextIntlClientProvider>
  );
}
