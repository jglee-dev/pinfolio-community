import { getTranslations } from 'next-intl/server';
import { Flame, MapPin, Star } from 'lucide-react';
import JourneyIllustration from '@/components/illustrations/Journey';

export default async function HeroPreviewCard() {
  const t = await getTranslations('Landing');

  return (
    <div className="relative mx-auto w-full max-w-md pt-2 pb-6 sm:pr-6">
      {/* Main Trip Card */}
      <div className="rounded-card border border-border-subtle bg-bg-surface p-5 shadow-card">
        {/* Stylized Route Map */}
        <div className="relative h-40 w-full overflow-hidden rounded-panel border border-border-subtle bg-bg-surface-muted">
          <JourneyIllustration />
        </div>

        <h2 className="mt-4 text-base font-bold text-text-primary">{t('preview.tripTitle')}</h2>

        {/* Mini Photo Strip */}
        <div className="mt-3 grid grid-cols-4 gap-2">
          <div className="h-12 rounded-lg bg-brand-mint-surface"></div>
          <div className="h-12 rounded-lg bg-brand-mint-accent/45"></div>
          <div className="h-12 rounded-lg bg-accent-coral-soft"></div>
          <div className="h-12 rounded-lg bg-bg-surface-muted"></div>
        </div>

        {/* Day Summary */}
        <ul className="mt-3.5 space-y-1.5 text-xs text-text-subtle">
          <li className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-accent-coral" aria-hidden="true" />
            <span>{t('preview.day1')}</span>
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-accent-coral" aria-hidden="true" />
            <span>{t('preview.day2')}</span>
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-accent-coral" aria-hidden="true" />
            <span>{t('preview.day3')}</span>
          </li>
        </ul>
      </div>

      {/* Floating Course Card (Desktop/Tablet) */}
      <div className="mt-3 rounded-panel border border-border-subtle bg-bg-surface px-4 py-3 shadow-floating sm:absolute sm:top-14 sm:-right-2 sm:mt-0 sm:w-64">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-coral-soft text-accent-coral-text">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-text-primary">{t('preview.floatingCourseTitle')}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-text-muted">
              <span>{t('preview.floatingCourseMeta')}</span>
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
            </p>
          </div>
        </div>
      </div>

      {/* Floating Trending Pill*/}
      <div className="mt-3 inline-flex items-center gap-1.5 rounded-chip border border-border-subtle bg-bg-surface px-3.5 py-2 text-xs font-semibold text-text-secondary shadow-floating sm:absolute sm:right-2 sm:-bottom-1 sm:mt-0">
        <Flame className="h-3.5 w-3.5 text-accent-coral" aria-hidden="true" />
        <span>{t('preview.trendingBadge')}</span>
      </div>
    </div>
  );
}
