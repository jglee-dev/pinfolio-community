import { getTranslations } from 'next-intl/server';
import { MapPin, Plus } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import HeroPreviewCard from './HeroPreviewCard';

export default async function HeroSection() {
  const t = await getTranslations('Landing');

  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Copy & CTA */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-1.5 rounded-chip border border-border-subtle bg-bg-surface px-3.5 py-1.5 text-xs font-medium text-text-secondary">
            <MapPin className="h-3.5 w-3.5 text-accent-coral" aria-hidden="true" />
            <span>{t('badge')}</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-text-primary sm:text-5xl sm:leading-[1.15]">
            {t('heroTitleLine1')}
            <span className="block text-brand-primary">{t('heroTitleLine2')}</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
            {t('heroDescriptionLine1')}
            <br />
            {t('heroDescriptionLine2')}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/about"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-button bg-brand-primary px-6 text-sm font-semibold text-text-inverse transition hover:bg-brand-primary-hover"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              {t('primaryCta')}
            </Link>

            <Link
              href="/login"
              className="inline-flex h-11 items-center justify-center rounded-button border border-border-strong bg-bg-surface px-6 text-sm font-semibold text-text-secondary transition hover:border-border-focus hover:text-brand-primary"
            >
              {t('secondaryCta')}
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-text-muted">
            <span>{t('stats.pins')}</span>
            <span aria-hidden="true">·</span>
            <span>{t('stats.courses')}</span>
            <span aria-hidden="true">·</span>
            <span>{t('stats.travelers')}</span>
          </div>
        </div>

        {/* Right Preview */}
        <div className="lg:col-span-6">
          <HeroPreviewCard />
        </div>
      </div>
    </section>
  );
}
