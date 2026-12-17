import { getTranslations } from 'next-intl/server';
import { Compass, Sparkles } from 'lucide-react';
import { SERVICE_NAME } from '@/const/common';

const HIGHLIGHTS = [
  { key: 'pin', Icon: Compass, iconBg: 'bg-brand-mint-surface text-brand-primary' },
  { key: 'route', Icon: Compass, iconBg: 'bg-accent-coral-soft text-accent-coral-text' },
  { key: 'community', Icon: Compass, iconBg: 'bg-bg-surface-muted text-brand-secondary' },
] as const;

export default async function FeatureHighlightsSection() {
  const t = await getTranslations('Landing');

  return (
    <section className="border-t border-border-subtle bg-bg-surface/70 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-brand-primary uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {SERVICE_NAME}
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">{t('highlightsTitle')}</h2>
          <p className="mt-2 text-sm text-text-muted">{t('highlightsSubtitle')}</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {HIGHLIGHTS.map(({ key, Icon, iconBg }) => (
            <article key={key} className="rounded-panel border border-border-subtle bg-bg-surface p-6 shadow-floating/40">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold text-text-primary">{t(`highlights.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{t(`highlights.${key}.description`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
