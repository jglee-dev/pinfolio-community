import { getTranslations } from 'next-intl/server';
import { MapPin, MessageSquareQuote, Route } from 'lucide-react';

const FEATURES = [
  { key: 'pin', Icon: MapPin, badgeClass: 'bg-accent-coral-soft text-accent-coral-text' },
  { key: 'route', Icon: Route, badgeClass: 'bg-brand-mint-surface text-brand-primary' },
  {
    key: 'community',
    Icon: MessageSquareQuote,
    badgeClass: 'bg-bg-surface-muted text-brand-secondary',
  },
];

export default async function CoreFeatures() {
  const t = await getTranslations('About');

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {FEATURES.map(({ key, Icon, badgeClass }) => (
        <article key={key} className="rounded-panel border border-border-subtle bg-bg-surface p-6 shadow-floating/40">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${badgeClass}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-bold text-text-primary">{t(`features.${key}.title`)}</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">{t(`features.${key}.description`)}</p>
        </article>
      ))}
    </div>
  );
}
