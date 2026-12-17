import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Plus } from 'lucide-react';
import GlobePinIllustration from './_components/GlobePinIllustration';

const QUICK_LINKS = [
  { key: 'recommended', href: '/explore?tab=recommended' },
  { key: 'popular', href: '/explore?tab=popular' },
  { key: 'realtime', href: '/feed' },
] as const;

export default async function LocaleNotFound() {
  const t = await getTranslations('NotFound');

  return (
    <section className="relative flex min-h-[calc(100dvh-8rem)] w-full flex-col items-center justify-center overflow-hidden bg-[#f2f8f6] px-4 py-10 sm:px-6 sm:py-16">
      {/* Subtle background grid / contour feel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 20%, rgba(164, 213, 202, 0.35), transparent 40%), radial-gradient(circle at 85% 80%, rgba(164, 213, 202, 0.25), transparent 40%)',
        }}
      />

      {/* Main Card */}
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center rounded-3xl bg-white/95 px-6 py-10 text-center shadow-[0_18px_50px_-24px_rgba(17,62,56,0.18)] ring-1 ring-[#d8ebe6] backdrop-blur-xs sm:px-10 sm:py-12">
        <div className="mb-2">
          <GlobePinIllustration />
        </div>

        <span className="inline-flex items-center rounded-full bg-[#fdeceb] px-3 py-1 text-[11px] font-bold tracking-wider text-[#d85c4e] uppercase">
          {t('badge')}
        </span>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#122b28] sm:text-[28px]">{t('title')}</h1>
        <p className="mt-1 text-sm font-semibold text-[#1f3d39] sm:text-base">{t('subtitle')}</p>

        <p className="mt-4 text-sm leading-relaxed text-[#526c68]">
          {t('descriptionLine1')}
          <br className="hidden sm:inline" /> {t('descriptionLine2')}
        </p>

        {/* Action Buttons */}
        <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
          <Link
            href="/feed"
            className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[#17645a] px-6 text-sm font-semibold text-white transition hover:bg-[#12524a] sm:w-auto"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('backToFeed')}
          </Link>
          <Link
            href="/"
            className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#cfe1dc] bg-white px-6 text-sm font-semibold text-[#1e3d39] transition hover:bg-[#f4faf8] sm:w-auto"
          >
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
            className="inline-flex items-center rounded-full border border-[#d6e7e2] bg-white/90 px-4 py-1.5 text-xs font-medium text-[#3b5954] transition hover:border-[#8fc2b7] hover:text-[#17645a]"
          >
            {t(`tags.${item.key}`)}
          </Link>
        ))}
      </nav>
    </section>
  );
}
