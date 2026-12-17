import { getTranslations } from 'next-intl/server';
import { Plus } from 'lucide-react';
import { buttonClass } from '@/components/ui/Button';
import { Link } from '@/i18n/navigation';
import GlobePinIllustration from '@/components/illustrations/GlobePin';

const QUICK_LINKS = [
  { key: 'recommended', href: '/explore?tab=recommended' },
  { key: 'popular', href: '/explore?tab=popular' },
  { key: 'realtime', href: '/feed' },
] as const;

export default async function LocaleNotFound() {
  const t = await getTranslations('NotFound');

  return (
    <section className="relative flex min-h-[calc(100dvh-8rem)] w-full flex-col items-center justify-center overflow-hidden bg-bg-canvas px-4 py-10 sm:px-6 sm:py-16">
      {/* Subtle background grid / contour feel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 20%, var(--color-brand-mint-surface), transparent 40%), radial-gradient(circle at 85% 80%, var(--color-brand-mint-surface), transparent 40%)',
        }}
      />

      {/* Main Card */}
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center rounded-card bg-bg-surface/95 px-6 py-10 text-center shadow-card ring-1 ring-border-subtle backdrop-blur-xs sm:px-10 sm:py-12">
        <div className="mb-2">
          <GlobePinIllustration />
        </div>

        <span className="inline-flex items-center rounded-full bg-status-error-bg px-3 py-1 text-[11px] font-bold tracking-wider text-status-error uppercase">
          {t('badge')}
        </span>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-text-primary sm:text-[28px]">{t('title')}</h1>
        <p className="mt-1 text-sm font-semibold text-text-primary sm:text-base">{t('subtitle')}</p>

        <p className="mt-4 text-sm leading-relaxed text-text-muted">
          {t('descriptionLine1')}
          <br className="hidden sm:inline" /> {t('descriptionLine2')}
        </p>

        {/* Action Buttons */}
        <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
          <Link href="/feed" className={buttonClass('primary', 'w-full sm:w-auto')}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('backToFeed')}
          </Link>
          <Link href="/" className={buttonClass('secondary', 'w-full sm:w-auto')}>
            {t('goHome')}
          </Link>
        </div>
      </div>

      {/* Bottom Quick Navigation Chips */}
      <nav aria-label="Quick links" className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-2">
        {QUICK_LINKS.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className="inline-flex items-center rounded-full border border-border-subtle bg-bg-surface/90 px-4 py-1.5 text-xs font-medium text-text-muted transition hover:border-brand-primary hover:text-brand-primary"
          >
            {t(`tags.${item.key}`)}
          </Link>
        ))}
      </nav>
    </section>
  );
}
