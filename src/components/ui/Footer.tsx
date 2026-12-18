import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';

export default async function Footer() {
  const t = await getTranslations('Footer');

  return (
    <footer className="w-full border-t border-border-subtle bg-bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-text-muted sm:flex-row sm:px-6">
        <p>{t('copyright')}</p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          <Link href="/about" className="transition hover:text-brand-primary">
            {t('about')}
          </Link>
          <Link href="/terms" className="transition hover:text-brand-primary">
            {t('terms')}
          </Link>
          <Link href="/privacy" className="transition hover:text-brand-primary">
            {t('privacy')}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
