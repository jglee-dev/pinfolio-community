import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { type Locale, routing } from '@/i18n/routing';
import { getCurrentMember } from '@/lib/supabase/server';
import { LayoutProviders } from '@/components/providers/LayoutProviders';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import '../globals.css';

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Pick<LocaleLayoutProps, 'params'>): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;

  const t = await getTranslations('Metadata');
  const localizedPath = `/${locale}`;

  return {
    title: {
      default: t('titleDefault'),
      template: t('titleTemplate'),
    },
    description: t('description'),
    alternates: {
      canonical: localizedPath,
      languages: {
        ko: '/ko',
        en: '/en',
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
      url: localizedPath,
      siteName: t('ogSiteName'),
      title: t('titleDefault'),
      description: t('description'),
    },
    twitter: {
      card: 'summary_large_image',
      title: t('titleDefault'),
      description: t('description'),
    },
    robots: {
      index: false,
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  const member = await getCurrentMember();

  return (
    <html lang={locale} className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-bg-canvas text-text-primary break-keep">
        <LayoutProviders>
          <Header member={member} />
          {children}
          <Footer />
        </LayoutProviders>
      </body>
    </html>
  );
}
