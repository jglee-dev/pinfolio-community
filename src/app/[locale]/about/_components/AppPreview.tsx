import { getTranslations } from 'next-intl/server';
import { MapPin, Route, Star } from 'lucide-react';

export default async function AppPreview() {
  const t = await getTranslations('About');
  const tags = t.raw('mockup.tags') as string[];

  return (
    <div className="relative mx-auto w-full max-w-sm pt-2 pb-8 sm:px-4">
      {/* Floating Top-Right Badge */}
      <div className="mb-3 inline-flex items-center gap-1.5 rounded-chip border border-border-subtle bg-bg-surface px-3 py-1.5 text-xs font-semibold text-text-secondary shadow-floating sm:absolute sm:top-10 sm:-right-2 sm:z-20 sm:mb-0">
        <Route className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
        <span>{t('mockup.routeBadge')}</span>
      </div>

      {/* Phone Frame */}
      <div className="mx-auto w-[276px] rounded-[36px] border-[6px] border-text-primary bg-bg-surface p-3 shadow-card">
        <div className="mx-auto mb-2 h-4 w-20 rounded-full bg-text-primary" aria-hidden="true" />

        {/* Stylized Map Screen */}
        <div className="relative h-72 overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface-muted">
          <svg viewBox="0 0 260 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
            <rect width="260" height="280" fill="#e9f4f0" />
            <path d="M0 75H260M0 155H260M0 225H260M80 0V280M175 0V280" stroke="#d2e7e1" strokeWidth="1.2" />
            <path d="M46 112C82 142 118 106 154 128C188 148 205 182 222 204" stroke="#17645a" strokeWidth="2.5" strokeDasharray="4 4" />
            <circle cx="52" cy="108" r="7" fill="#ff7b6b" stroke="#ffffff" strokeWidth="2" />
            <circle cx="152" cy="126" r="7" fill="#ff7b6b" stroke="#ffffff" strokeWidth="2" />
            <circle cx="218" cy="198" r="7" fill="#17645a" stroke="#ffffff" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Floating Pin Added Pill */}
      <div className="mt-3 inline-flex items-center gap-1 rounded-chip border border-border-subtle bg-bg-surface px-3 py-1.5 text-xs font-semibold text-brand-primary shadow-floating sm:absolute sm:bottom-28 sm:-left-2 sm:z-20 sm:mt-0">
        <MapPin className="h-3.5 w-3.5 text-accent-coral" aria-hidden="true" />
        <span>{t('mockup.pinAdded')}</span>
      </div>

      {/* Bottom Floating Itinerary Card */}
      <div className="mt-3 rounded-panel border border-border-subtle bg-bg-surface p-3.5 shadow-floating sm:absolute sm:right-0 sm:-bottom-1 sm:z-20 sm:mt-0 sm:w-72">
        <p className="text-xs font-bold text-text-primary">{t('mockup.cardTitle')}</p>
        <div className="mt-1.5 flex items-center gap-1 text-[11px] text-amber-500" aria-hidden="true">
          <Star className="h-3 w-3 fill-current" />
          <Star className="h-3 w-3 fill-current" />
          <Star className="h-3 w-3 fill-current" />
          <Star className="h-3 w-3 fill-current" />
          <Star className="h-3 w-3 fill-current" />
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span key={tag} className="rounded-md bg-brand-mint-surface px-2 py-0.5 text-[10px] font-medium text-brand-primary">
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-2 truncate text-[11px] text-text-muted">{t('mockup.stops')}</p>
      </div>
    </div>
  );
}
