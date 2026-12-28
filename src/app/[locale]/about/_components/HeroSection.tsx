import { getTranslations } from 'next-intl/server';
import AppPreview from './AppPreview';

export default async function HeroSection() {
  const t = await getTranslations('About');

  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-16 sm:pb-16">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center rounded-full bg-brand-mint-surface px-3 py-1 text-[11px] font-bold tracking-wider text-brand-primary uppercase">
            {t('badge')}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-5xl sm:leading-[1.15]">
            {t('titleLine1')}
            <span className="block text-brand-primary">{t('titleLine2')}</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
            {t('descriptionLine1')}
            <br />
            {t('descriptionLine2')}
          </p>

          {/* <div className="mt-7">
            <StoreDownloadButtons />
          </div> */}
          <p className="mt-7 text-sm font-semibold text-brand-primary">{t('comingSoon')}</p>

          {/* Metrics */}
          {/* <dl className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-text-muted sm:text-sm">
            <div className="flex items-baseline gap-1.5">
              <dt>{t('stats.pinsLabel')}</dt>
              <dd className="font-bold text-text-primary">{t('stats.pinsValue')}</dd>
            </div>
            <div className="flex items-baseline gap-1.5">
              <dt>{t('stats.coursesLabel')}</dt>
              <dd className="font-bold text-text-primary">{t('stats.coursesValue')}</dd>
            </div>
            <div className="flex items-baseline gap-1.5">
              <dt>{t('stats.ratingLabel')}</dt>
              <dd className="inline-flex items-center gap-1 font-bold text-text-primary">
                <Compass className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                {t('stats.ratingValue')}
              </dd>
            </div>
          </dl> */}
        </div>

        <div className="lg:col-span-5">
          <AppPreview />
        </div>
      </div>
    </section>
  );
}
