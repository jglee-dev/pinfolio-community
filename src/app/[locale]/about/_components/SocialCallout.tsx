import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';

export default async function SocialCallout() {
  const t = await getTranslations('About');

  return (
    <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-card border border-border-subtle bg-bg-surface px-6 py-5 sm:flex-row sm:items-center sm:px-8">
      <div>
        <h2 className="text-sm font-bold text-text-primary sm:text-base">{t('socialNote.title')}</h2>
        <p className="mt-1 text-xs text-text-muted sm:text-sm">{t('socialNote.description')}</p>
      </div>
      <Link
        href="/login"
        className="inline-flex h-10 shrink-0 items-center justify-center rounded-button bg-brand-primary px-5 text-sm font-semibold text-text-inverse transition hover:bg-brand-primary-hover"
      >
        {t('socialNote.cta')}
      </Link>
    </div>
  );
}
