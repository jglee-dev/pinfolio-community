'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';

export default function LocaleError({ retry }: { retry: () => void }) {
  const t = useTranslations('Error');

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-text-primary">{t('title')}</h1>
      <p className="mt-3 text-sm text-text-muted">{t('description')}</p>
      <Button variant="primary" className="mt-7" onClick={retry}>
        {t('retry')}
      </Button>
    </main>
  );
}
